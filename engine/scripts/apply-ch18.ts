/**
 * Apply ch18 fills to Recursive_Function_Rc.tex.
 * Anchors by exact fingerprint of the step text inside the theorem's proof region.
 * Usage: npx tsx engine/scripts/apply-ch18.ts [--dry] [--fills=r1|r2] [--thm=N]
 */
import fs from 'fs';
import { execSync } from 'child_process';
import { fingerprint, stepsFor } from './ch18-lab';
import { fills as fillsR2 } from './ch18-fills';
import { fills as fillsR1 } from './ch18-fills-r1';

const dry = process.argv.includes('--dry');
const fillsArg = process.argv.find((a) => a.startsWith('--fills='))?.slice('--fills='.length) ?? 'r2';
const thmArg = process.argv.find((a) => a.startsWith('--thm='))?.slice('--thm='.length);
const allFills = fillsArg === 'r1' ? fillsR1 : fillsR2;
const fills = thmArg ? allFills.filter((f) => String(f.thm) === thmArg) : allFills;
console.log('fills source', fillsArg, 'count', fills.length, thmArg ? `thm=${thmArg}` : 'all');
const texPath = 'src/data/theorems/Recursive_Function_Rc.tex';
const text = fs.readFileSync(texPath, 'utf8');
const EOL = text.includes('\r\n') ? '\r\n' : '\n';

// statement start offsets (theorem n = n-th `\[ ... \Rq ... \]`)
const stmts: number[] = [];
{
  const re = /\\\[[^\]]*?\\Rq[^\]]*?\\\]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) stmts.push(m.index);
}
console.log('statements:', stmts.length);

function region(thm: number) {
  const s = stmts[thm - 1]!;
  const e = stmts[thm] ?? text.length;
  return { s, e };
}

const RQ = /\\Rq(?:\s*\\sim)?/g;
function segmentsOf(from: number, to: number) {
  // returns [{start,end,fp}] where end = index of next \Rq (insertion point) or `to`
  const sub = text.slice(from, to);
  const marks: Array<{ idx: number; len: number }> = [];
  let m: RegExpExecArray | null;
  RQ.lastIndex = 0;
  while ((m = RQ.exec(sub))) marks.push({ idx: m.index, len: m[0].length });
  const segs: Array<{ start: number; end: number; fp: string; raw: string }> = [];
  for (let i = 0; i < marks.length; i++) {
    const start = from + marks[i]!.idx + marks[i]!.len;
    const end = from + (marks[i + 1]?.idx ?? sub.length);
    let raw = text.slice(start, end);
    raw = raw.replace(/\\Ri\b/g, ' ').replace(/\\{2,}/g, ' ').replace(/\\end\{math\}[\s\S]*$/, '');
    segs.push({ start, end, fp: '', raw });
  }
  // the text *before* the first \Rq is also a step (first step of proof)
  return { segs, marks, sub };
}

type Ins = { at: number; mids: string[]; label: string };
const inserts: Ins[] = [];

function bookBody(expr: string) {
  return expr.trim().replace(/\s+/g, ' ');
}

/** Absolute [start,end) spans of each `\\begin{math}...\\end{math}` in [s,e). */
function mathBlocks(s: number, e: number): Array<{ start: number; end: number }> {
  const blocks: Array<{ start: number; end: number }> = [];
  let from = s;
  while (from < e) {
    const b = text.indexOf('\\begin{math}', from);
    if (b < 0 || b >= e) break;
    const close = text.indexOf('\\end{math}', b);
    if (close < 0 || close >= e) break;
    const end = close + '\\end{math}'.length;
    blocks.push({ start: b, end });
    from = end;
  }
  return blocks;
}

for (const f of fills) {
  const { s, e } = region(f.thm);
  const proofIdx = f.proof ?? 0;
  const blocks = mathBlocks(s, e);
  const block = blocks[proofIdx];
  if (!block) {
    console.log(`NO MATH BLOCK #${f.thm} proof=${proofIdx} (have ${blocks.length})`);
    process.exitCode = 1;
    continue;
  }
  const reg = text.slice(block.start, block.end);
  const rel = (re: RegExp) => {
    const m = re.exec(reg);
    return m ? block.start + m.index : -1;
  };
  let pFrom: number;
  let pTo: number;
  const endMath = block.end - '\\end{math}'.length;
  const p2 = rel(/premise \\; 2:/);
  const p1 = rel(/premise \\; 1:/);
  const concl = rel(/conclusion:/);
  if (f.part === 'then') {
    pFrom = p2;
    pTo = concl > 0 ? concl : endMath;
  } else if (f.part === 'base') {
    pFrom = p1;
    pTo = p2 > 0 ? p2 : endMath;
  } else {
    pFrom = block.start;
    pTo = concl > 0 ? concl : endMath;
  }
  if (pFrom < 0) {
    console.log(`NO PART #${f.thm} proof=${proofIdx} ${f.part}`);
    process.exitCode = 1;
    continue;
  }
  const steps = stepsFor(f.thm, f.part, proofIdx);
  const target = fingerprint(steps[f.k]!);
  const occurrence = steps.slice(0, f.k).filter((x) => fingerprint(x) === target).length;

  const sub = text.slice(pFrom, pTo);
  const chunks: Array<{ endIdx: number; raw: string }> = [];
  RQ.lastIndex = 0;
  const cuts: number[] = [];
  let m: RegExpExecArray | null;
  while ((m = RQ.exec(sub))) cuts.push(m.index);
  let prev = 0;
  const prelude = /premise \\; [12]:\s*\\\\|\\Ri\s*\\+/g;
  for (let i = 0; i <= cuts.length; i++) {
    const endIdx = i < cuts.length ? cuts[i]! : sub.length;
    let raw = sub.slice(prev, endIdx);
    const lastPre = [...raw.matchAll(prelude)].pop();
    if (lastPre) raw = raw.slice(lastPre.index! + lastPre[0].length);
    chunks.push({ endIdx, raw });
    if (i < cuts.length) {
      const mm = /\\Rq(?:\s*\\sim)?/.exec(sub.slice(cuts[i]!))!;
      prev = cuts[i]! + mm[0].length;
    }
  }
  const matches = chunks
    .map((c, idx) => ({ idx, fp: fingerprint(c.raw.replace(/\\{2,}/g, ' ').replace(/\\Ri\b/g, ' ')), c }))
    .filter((x) => x.fp === target);
  const hit = matches[occurrence];
  if (!hit) {
    console.log(
      `NO ANCHOR #${f.thm} proof=${proofIdx} ${f.part} k=${f.k}\n  want ${target}`
    );
    process.exitCode = 1;
    continue;
  }
  inserts.push({
    at: pFrom + hit.c.endIdx,
    mids: f.mids,
    label: `#${f.thm} p${proofIdx} ${f.part} k=${f.k}`,
  });
}

if (process.exitCode) process.exit(1);
inserts.sort((a, b) => b.at - a.at);
let out = text;
for (const ins of inserts) {
  // find start of the line holding the next \Rq (insertion at `at` which points at next \Rq or end)
  const lines = ins.mids.map((m) => `\\Rq${bookBody(m)} \\\\\\\\\\\\`).join(EOL) + EOL;
  // ensure insertion at start of line
  let at = ins.at;
  const lineStart = out.lastIndexOf('\n', at - 1) + 1;
  if (lineStart !== at) {
    // next \Rq is mid-line; insert before it with preceding newline handled
    out = out.slice(0, at) + EOL + lines.replace(/\r?\n$/, '') + out.slice(at);
  } else {
    out = out.slice(0, at) + lines + out.slice(at);
  }
  console.log('insert', ins.label, ins.mids.length);
}
if (!dry) {
  fs.writeFileSync(texPath, out);
  execSync('node scripts/extract-induction.js', { stdio: 'inherit' });
  execSync('node scripts/extract-proof-steps.js', { stdio: 'inherit' });
}
console.log('done', dry ? '(dry)' : '');
