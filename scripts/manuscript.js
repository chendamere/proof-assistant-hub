/**
 * Shared reader for the LaTeX chapters in src/data/theorems.
 * extract-theorems.js, extract-proof-steps.js and extract-induction.js all read
 * through this module, so a statement has the same number in every output.
 * The .tex files are only read, never written.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const THEOREMS_DIR = path.join(ROOT, 'src', 'data', 'theorems');
export const EXPANSIONS_FILE = path.join(ROOT, 'src', 'data', 'proof-expansions.json');

/** Book order of the third edition (main.tex). Keep in step with src/data/rulePosition.ts. */
export const CHAPTER_ORDER = [
  'Rules_of_Operators',
  'Rules of Three Fundamental Relationships',
  'Theorems_of_Relationship_of_Node_Value_Comparison',
  'Theorems_of_Node_Null_Comparison',
  'Theorems_of_Identical_Node_Comparison',
  'Swap_Theorems_of_Same_Operand',
  'Theorems_of_Operators_and_Relationships',
  'Rules_of_Empty_Branch_Function',
  'Next_Order_Induction',
  'Recursive_Function_R',
  'Previous_Order_Induction',
  'Recursive_Function_R_Prev',
  'Rules_of_Node_Ring',
  'Rules_of_Node_Connectivity',
  'Rules_of_Node_Continuity',
  'Rules_of_Relationship_of_Subnode',
  'Tree_Order_Induction',
  'Recursive_Function_Rc',
  'Rules_of_Number_Equal_Relationship',
  'Rules_of_Number_More_Less_Than',
  'Axioms_of_Assign_Operator',
  'Rules_of_Assign_Operator_Temp_Space',
  'Theorems_of_Insert_Node_Function',
  'Theorems_of_Delete_Node_Function',
  'Theorems_of_Assign_Operator',
  'Function_Cpo',
  'Recursive_Function_Rcpo',
  'Addition',
  'Recursive_Function_Rcpm',
  'Multiplication',
  'Paradox',
];

export function chapterFiles() {
  const present = fs.readdirSync(THEOREMS_DIR).filter((f) => f.endsWith('.tex')).map((f) => f.slice(0, -4));
  const unknown = present.filter((f) => !CHAPTER_ORDER.includes(f));
  if (unknown.length) console.warn(`Not in chapter order, skipped: ${unknown.join(', ')}`);
  return CHAPTER_ORDER.filter((f) => present.includes(f)).map((f) => path.join(THEOREMS_DIR, `${f}.tex`));
}

const RQ = /\\+Rq\b/;
const RI = /\\+Ri\b/;
const trimCommas = (s) => s.replace(/^[\s,]+|[\s,]+$/g, '');

/** Fold LaTeX spellings and spacing that carry no meaning. */
function clean(s) {
  return s
    .replace(/\\{2,}/g, ' ')
    .replace(/\\(?=[\s,])/g, ' ')
    // A missing ")" in `if(i \Pe j}` is a typing slip.
    .replace(/\{if\(([^(){}]*)\}/g, '{if($1)}')
    .replace(/\\&/g, '&')
    .replace(/\\_/g, '_')
    .replace(/\b([A-Za-z])\s+_\s*/g, '$1_')
    .replace(/_\{(\d+)\}/g, '_$1')
    .replace(/([A-Za-z0-9}])(\\(?:n?[OP]|T[ct]|B[lr]?[bs])[a-z]*)/g, '$1 $2')
    .replace(/(\\(?:n?P|O|T)[a-z]*)\s*:/g, '$1:')
    .replace(/\s+/g, ' ')
    .replace(/,(\s*,)+/g, ',')
    .trim();
}

/** Body of one side, without outer commas. */
export const body = (s) => trimCommas(clean(s));
/** Comma-wrapped expression; the empty expression is ",". */
export const wrap = (s) => {
  const b = body(s);
  return b ? `,${b},` : ',';
};

function topItems(s) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const c of s) {
    if (c === '{' || c === '(') depth++;
    else if ((c === '}' || c === ')') && depth > 0) depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/**
 * `\sim` stands for the whole other side. The checker's own expansion drops an
 * item that is also written beside `\sim`, so write those cases out in full.
 */
export function expandRepeatedSim(left, right) {
  const R = topItems(right);
  if (!R.includes('\\sim')) return right;
  const L = topItems(left);
  const key = (s) => s.replace(/\s+/g, '');
  const seen = new Set(L.map(key));
  if (!R.some((x) => x !== '\\sim' && seen.has(key(x)))) return right;
  return R.flatMap((x) => (x === '\\sim' ? L : [x])).join(', ');
}

function splitEq(text) {
  const m = RQ.exec(text);
  if (!m) return null;
  return { left: body(text.slice(0, m.index)), right: body(text.slice(m.index + m[0].length)) };
}

const wrapEq = (eq) => (eq ? { left: wrap(eq.left), right: wrap(expandRepeatedSim(eq.left, eq.right)) } : null);

const PLACEHOLDER = /^[\s,]*<\d+>[\s,]*$/;

/**
 * Read the lines of one proof into a chain. Steps are separated by \Rq; a line
 * without \Rq continues the step above it. A case-split proof ends a chain with
 * a bare `<1>`, lists one chain per case, and resumes with `<1>`. Those chains
 * are kept apart with a "," separator.
 */
function readChain(lines) {
  const chunks = [];
  let cur = null;
  let inCases = false;
  let gap = false;
  const macros = new Map();
  for (const raw of lines) {
    const line = raw.replace(/\\+\s*$/, '').trim();
    if (!line) {
      gap = true;
      continue;
    }
    const afterGap = gap;
    gap = false;
    const macro = line.match(/^\(\s*,?\s*(<\d+>)\s*,?\s*\\Rq\s*([\s\S]*)\)$/);
    if (macro) {
      macros.set(macro[1], body(macro[2]));
      continue;
    }
    if (/^proof\s*\d*\s*:$/i.test(line)) {
      cur = null;
      continue;
    }
    const opens = /^\\+Rq\b/.test(line);
    const awaiting = cur !== null && /\\+Rq[\s,]*$/.test(cur.text);
    const lastStep = cur === null ? '' : cur.text.split(RQ).pop();
    if (cur !== null && !opens && !awaiting) {
      if (PLACEHOLDER.test(lastStep)) {
        inCases = true;
        cur = null;
      } else if (PLACEHOLDER.test(line)) {
        inCases = false;
        cur = null;
      } else if (line.startsWith(',') && (inCases || afterGap)) {
        cur = null;
      }
    }
    if (cur === null) {
      cur = { text: line };
      chunks.push(cur);
    } else cur.text += ' ' + line;
  }
  const out = [];
  for (const chunk of chunks) {
    let text = chunk.text;
    for (const [name, value] of macros) text = text.split(name).join(value);
    const steps = text.split(RQ).map(wrap);
    if (steps.length === 1 && steps[0] === ',') continue;
    if (out.length) out.push(',');
    out.push(...steps);
  }
  return out;
}

function labelOf(line) {
  if (/^premise\s*(?:\\;)?\s*1\b/i.test(line)) return 'base';
  if (/^premise\s*(?:\\;)?\s*2\b/i.test(line)) return 'step';
  if (/^conclusion\b/i.test(line)) return 'conclusion';
  return null;
}

const joinLines = (lines) => lines.map((l) => l.replace(/\\+\s*$/, '').trim()).join(' ');

function readInduction(lines) {
  const parts = { base: [], step: [], conclusion: [] };
  let current = null;
  for (const line of lines) {
    const label = labelOf(line);
    if (label) current = label;
    else if (current) parts[current].push(line);
  }
  const at = parts.step.findIndex((l) => RI.test(l));
  let hypothesis = null;
  let thenLines = parts.step;
  if (at >= 0) {
    const [before, after] = parts.step[at].split(RI);
    hypothesis = wrapEq(splitEq(joinLines([...parts.step.slice(0, at), before])));
    thenLines = [after, ...parts.step.slice(at + 1)];
  }
  return {
    base: readChain(parts.base),
    hypothesis,
    then: readChain(thenLines),
    conclusion: wrapEq(splitEq(joinLines(parts.conclusion))),
  };
}

/** `A \Rq B \Ri <chain>`: the antecedent is a local hypothesis for the chain. */
function readHypothetical(lines) {
  const at = lines.findIndex((l) => RI.test(l));
  const [before, after] = lines[at].split(RI);
  const then = readChain([after, ...lines.slice(at + 1)]);
  return {
    base: [],
    hypothesis: wrapEq(splitEq(joinLines([...lines.slice(0, at), before]))),
    then,
    conclusion: then.length >= 2 ? { left: then[0], right: then[then.length - 1] } : null,
  };
}

const DISPLAY = /^\\\[([\s\S]*)\\\]$/;
const displayBody = (l) => l?.match(DISPLAY)?.[1].trim() ?? null;

function heading(line) {
  const m = line.match(/^\\(chapter|section|subsection|subsubsection)\s*\{(.*)\}/);
  if (!m) return null;
  const text = m[2].replace(/\\(begin|end)\{math\}/g, ' ').replace(/\\[&_]/g, (x) => x[1]).replace(/\s+/g, ' ').trim();
  return { kind: m[1], text };
}

export function parseChapter(filePath) {
  const filename = path.basename(filePath, '.tex');
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/).map((l) => l.replace(/(^|[^\\])%.*$/, '$1').trim());
  const rules = [];
  const schemas = [];
  const warnings = [];
  let chapter = '', section = '', subsection = '', subsubsection = '';
  let last = null;
  let schema = null;
  let inferenceSchema = false;

  const warn = (i, msg) => warnings.push(`${filename}.tex:${i + 1}: ${msg}`);
  const flushSchema = () => {
    if (schema?.base && schema.stepIf && schema.stepThen && schema.conclusion) schemas.push(schema);
    schema = null;
  };
  const addRule = (text, line) => {
    const hypothetical = RI.test(text);
    let eq;
    if (hypothetical) {
      const [ante, cons] = text.split(RI);
      const a = splitEq(ante), c = splitEq(cons);
      if (!a || !c) return warn(line, 'unreadable hypothetical rule');
      eq = { left: a.left, right: `${a.right}, \\Ri , ${c.left}, \\Rq , ${c.right}` };
    } else {
      eq = splitEq(text);
      if (!eq) return warn(line, 'statement without \\Rq');
      if (RQ.test(eq.right)) warn(line, 'statement with more than one \\Rq');
    }
    // `, \Rq ,` states nothing, and "Proof of paradox" quotes rules the book says do not hold.
    if (!eq.left && !eq.right) return;
    if (/^proof of paradox/i.test(section)) return;
    const index = rules.length + 1;
    last = {
      filename, index, line: line + 1, chapter, section, subsection, subsubsection,
      left: eq.left,
      right: hypothetical ? eq.right : expandRepeatedSim(eq.left, eq.right),
      hypothetical,
      key: `${filename}::${index}::, ${eq.left}, ⟺ , ${eq.right},`,
      steps: [],
      induction: [],
    };
    rules.push(last);
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;

    const h = heading(line);
    if (h) {
      if (h.kind === 'chapter') { chapter = h.text; section = subsection = subsubsection = ''; }
      if (h.kind === 'section') { flushSchema(); section = h.text; subsection = subsubsection = ''; }
      if (h.kind === 'subsection') { subsection = h.text; subsubsection = ''; inferenceSchema = false; }
      if (h.kind === 'subsubsection') subsubsection = h.text;
      if (h.kind !== 'subsubsection' && !/^premise|^conclusion/i.test(h.text)) last = null;
      if (/^axiom of /i.test(section) && /induction/i.test(section) && !schema) {
        schema = { filename, after: rules.length, title: section, base: null, stepIf: null, stepThen: null, conclusion: null };
      }
      continue;
    }

    if (line.startsWith('\\begin{math}')) {
      const start = i;
      const block = [];
      for (i++; i < lines.length && !lines[i].startsWith('\\end{math}'); i++) if (lines[i]) block.push(lines[i]);
      if (i >= lines.length) warn(start, 'unterminated math block');
      const text = joinLines(block);
      if (/\\Bigl/.test(text)) {
        if (!schema) inferenceSchema = true;
        continue;
      }
      if (schema && /^(premise|conclusion)/i.test(subsection)) {
        if (/^premise\s*1/i.test(subsection)) schema.base = wrapEq(splitEq(text));
        else if (/^premise\s*2/i.test(subsection)) {
          const [a, b = ''] = text.split(RI);
          schema.stepIf = wrapEq(splitEq(a));
          schema.stepThen = wrapEq(splitEq(b));
        } else schema.conclusion = wrapEq(splitEq(text));
        continue;
      }
      if (!last) {
        // Case-labelled axioms written inside a math block.
        let acc = '';
        for (const l of block) {
          const t = l.replace(/\\+\s*$/, '').trim();
          if (t.endsWith(':')) {
            if (acc) addRule(acc, start);
            acc = '';
            subsubsection = clean(t.slice(0, -1));
          } else acc += ' ' + t;
        }
        if (acc) addRule(acc, start);
        last = null;
        continue;
      }
      if (block.some((l) => labelOf(l) === 'base')) {
        const proof = readInduction(block);
        if (!proof.hypothesis || !proof.base.length || !proof.then.length) warn(start, 'incomplete induction proof');
        last.induction.push(proof);
      } else if (last.hypothetical && RI.test(text)) {
        last.induction.push(readHypothetical(block));
      } else {
        const chain = readChain(block);
        // A proof that opens with \Rq starts from the statement's left side.
        if (/^\\+Rq/.test(block[0] ?? '') && last.left) chain[0] = wrap(last.left);
        if (last.steps.length && chain.length) last.steps.push(',');
        last.steps.push(...chain);
      }
      continue;
    }

    const first = displayBody(line);
    if (first === null) {
      if (line.includes('\\[')) warn(i, 'unreadable display');
      continue;
    }
    const start = i;
    let text = first;
    // A statement may be spread over several display lines.
    while (!RQ.test(text) && displayBody(lines[i + 1]) !== null) text += ' ' + displayBody(lines[++i]);
    if (RQ.test(text) && !RI.test(text)) {
      let j = i + 1;
      if (!body(text.split(RQ)[1])) while (j < lines.length && !lines[j]) j++;
      for (; displayBody(lines[j]) !== null && !RQ.test(displayBody(lines[j])); j++) {
        text += ' ' + displayBody(lines[j]);
        i = j;
      }
    }
    // Premises of a hypothetical schema are conditions, not rules.
    if (inferenceSchema && /^premise/i.test(subsubsection)) continue;
    addRule(text, start);
  }
  flushSchema();
  return { filename, rules, schemas, warnings };
}

/** Flat step list for the table. Induction proofs are listed there for display. */
export function flatSteps(rule) {
  const chains = [];
  if (rule.steps.length) chains.push(rule.steps);
  for (const p of rule.induction) {
    if (p.base.length) chains.push(p.base);
    if (p.hypothesis) chains.push([p.hypothesis.left, p.hypothesis.right]);
    if (p.then.length) chains.push(p.then);
  }
  return chains.flatMap((c, i) => (i ? [',', ...c] : c));
}

/**
 * Completed proofs live in src/data/proof-expansions.json, keyed like the table.
 * An entry applies only while the manuscript proof it expands is unchanged.
 */
export function proofFingerprint(rule) {
  const text = JSON.stringify([rule.steps, rule.induction]).replace(/\s+/g, '');
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
}

export function loadBook({ expand = true } = {}) {
  const expansions = expand && fs.existsSync(EXPANSIONS_FILE) ? JSON.parse(fs.readFileSync(EXPANSIONS_FILE, 'utf-8')) : {};
  const book = chapterFiles().map(parseChapter);
  const used = new Set();
  for (const ch of book) {
    for (const w of ch.warnings) console.warn(w);
    for (const r of ch.rules) {
      r.source = proofFingerprint(r);
      const e = expansions[r.key];
      if (!e) continue;
      used.add(r.key);
      if (e.source !== r.source) {
        console.warn(`Stale expansion ignored: ${r.key}`);
        continue;
      }
      if (e.steps) r.steps = e.steps;
      if (e.induction) r.induction = e.induction;
    }
  }
  for (const k of Object.keys(expansions)) if (!used.has(k)) console.warn(`Unused expansion: ${k}`);
  return book;
}
