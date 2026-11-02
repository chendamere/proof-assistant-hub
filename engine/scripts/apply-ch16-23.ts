/**
 * Theorem 23: insert subnode-0 mids for expand (0→1) and collapse (4→5).
 * Redistribute hops 1→2 / 3→4 are covered by matchesPuSandwichNestRedistribute.
 */
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const CHAPTER = 'Rules_of_Relationship_of_Subnode';
const CO = [
  'Rules_of_Operators',
  'Rules of Three Fundamental Relationships',
  'Theorems_of_Relationship_of_Node_Value_Comparison',
  'Theorems_of_Node_Null_Comparison',
  'Theorems_of_Identical_Node_Comparison',
  'Rules_of_Empty_Branch_Function',
  'Swap_Theorems_of_Same_Operand',
  'Theorems_of_Operators_and_Relationships',
  'Next_Order_Induction',
  'Recursive_Function_R',
  'Previous_Order_Induction',
  'Recursive_Function_R_Prev',
  'Rules_of_Node_Ring',
  'Rules_of_Node_Connectivity',
  'Rules_of_Node_Continuity',
  'Rules_of_Relationship_of_Subnode',
];
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../..');
const texPath = path.join(root, `src/data/theorems/${CHAPTER}.tex`);

function toBook(expr: string) {
  return normalizeSpacing(
    fromOperatorFirst(expr)
      .replace(/R_\(/g, 'R\\_(')
      .replace(/\\On\s+([A-Za-z][A-Za-z0-9_]*)/g, '$1 \\On')
      .replace(/\\Op\s+([A-Za-z][A-Za-z0-9_]*)/g, '$1 \\Op')
      .replace(/\\Os\s+([A-Za-z][A-Za-z0-9_]*)/g, '$1 \\Os')
      .replace(/\\Pu\s+([A-Za-z][A-Za-z0-9_]*)/g, '$1 \\Pu')
      .replace(/\\nPu\s+([A-Za-z][A-Za-z0-9_]*)/g, '$1 \\nPu')
  );
}
function ensure(s: string) {
  let t = toBook(s).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function fingerprint(expr: string): string {
  return ensure(stripDisplayIfConditions(expr))
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
}
function bookBody(expr: string) {
  let body = toBook(expr).trim();
  if (!body.startsWith(',')) body = ',' + body;
  if (!body.endsWith(',')) body = body + ',';
  return body.replace(/,(?!\s)/g, ', ').replace(/,\s+$/, ',');
}
function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const pos = CO.indexOf(CHAPTER) * 100000 + 23;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
  new Map()
);
function j(a0: string, b0: string) {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const table = JSON.parse(fs.readFileSync(path.join(root, 'proof-steps-table.json'), 'utf8')) as Record<
  string,
  string[]
>;
const key = Object.keys(table).find((k) => k.startsWith(CHAPTER + '::23::'))!;
const steps = table[key]!.map(ensure);
const L0 = steps[0]!;
const S1 = steps[1]!;
const S4 = steps[4]!;
const S5 = steps[5]!;

const midOuter = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_1,}{,\\Tc c_2,},}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
const midT = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,}, \\Bb{s_2 \\Pu}{, s_2 \\Os, \\Tc c_1,}{, s_2 \\Os, \\Tc c_2,},}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
const mid4b = ensure(
  `,\\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,},\\Bb{s_2 \\Pu}{, s_2 \\Os, \\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,}, \\Bb{s_1 \\Pu}{, s_1 \\Os, \\Tc c_1,}{, s_1 \\Os, \\Tc c_3,},}{, s_2 \\Os, \\Bb{i \\Pb j}{,\\Tc c_2,}{,\\Tc c_4,},},`
);
const mid4a = ensure(
  `,\\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,},\\Bb{s_2 \\Pu}{, s_2 \\Os, \\Bb{i \\Pb j}{,\\Tc c_1,}{,\\Tc c_3,},}{, s_2 \\Os, \\Bb{i \\Pb j}{,\\Tc c_2,}{,\\Tc c_4,},},`
);

function checkPath(label: string, pathSteps: string[]) {
  console.log('\n===', label, '===');
  let ok = true;
  for (let i = 0; i < pathSteps.length - 1; i++) {
    const just = j(pathSteps[i]!, pathSteps[i + 1]!);
    console.log(`  ${i}->${i + 1}`, just ?? 'FAIL');
    if (!just) ok = false;
  }
  return ok;
}

const ok01 = checkPath('0→1', [L0, midOuter, midT, S1]);
const ok45 = checkPath('4→5', [S4, mid4b, mid4a, S5]);
console.log('1→2', j(steps[1]!, steps[2]!));
console.log('3→4', j(steps[3]!, steps[4]!));

if (!ok01 || !ok45) {
  console.error('Path incomplete; not applying');
  process.exit(1);
}

const lines = fs.readFileSync(texPath, 'utf8').split(/\r?\n/);
function findAnchor(fp: string): { start: number; end: number } | null {
  for (let i = 0; i < lines.length; i++) {
    if (!/\\Rq|,/.test(lines[i]!) || !/\\\\/.test(lines[i]!)) {
      // may start multi-line without Rq
    }
    const isRq = /\\Rq/.test(lines[i]!);
    const isOpen = /^\s*,/.test(lines[i]!) && /\\\\/.test(lines[i]!);
    if (!isRq && !isOpen) continue;
    let end = i;
    const buf: string[] = [];
    while (end < lines.length) {
      const l = lines[end]!;
      if (end > i && (/\\bigskip|\\end\{math\}|^proof:/i.test(l.trim()) || (/\\Rq/.test(l) && end > i))) break;
      buf.push(l.replace(/^\s*\\Rq\s*/, '').replace(/\\+\s*$/, ''));
      if (/\\\\/.test(l)) {
        if (fingerprint(buf.join(' ')) === fp) return { start: i, end };
        break;
      }
      end++;
      if (end < lines.length && /\\Rq/.test(lines[end]!) && end > i) break;
    }
  }
  return null;
}

function insertAfter(anchorFp: string, mids: string[], label: string) {
  const loc = findAnchor(anchorFp);
  if (!loc) throw new Error(`anchor not found for ${label}: ${anchorFp.slice(0, 80)}`);
  const trail = (lines[loc.end]!.match(/(\\+)\s*$/) || ['', '\\\\'])[1]!;
  const insert = mids.map((m) => `\\Rq${bookBody(m)}${trail}`);
  lines.splice(loc.end + 1, 0, ...insert);
  console.log(`inserted ${mids.length} after ${label} line ${loc.end + 1}`);
}

insertAfter(fingerprint(S4), [mid4b, mid4a], 'S4');
insertAfter(fingerprint(L0), [midOuter, midT], 'L0');

fs.writeFileSync(texPath, lines.join('\n'));
console.log('wrote', texPath);
execSync('node scripts/extract-proof-steps.js', { cwd: root, stdio: 'inherit' });
console.log('extract done');
