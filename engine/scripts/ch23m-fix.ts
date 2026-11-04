/**
 * usage: tsx engine/scripts/ch20-autofix.ts <thm> [--apply]
 * For each failing hop in flat / base / then, search mids; optionally apply to TeX.
 */
import fs from 'fs';
import { stepsFor, hypFor, just, Hyp, ensure, hasInduction } from './ch23m-lab';
import { searchMids, splitItems, joinItems } from './ch23m-mid';

function bbParts(expr: string): { head: string; cond: string; a1: string; a2: string } | null {
  const items = splitItems(expr);
  if (items.length !== 1) return null;
  const s = items[0]!;
  if (!s.startsWith('\\Bb{')) return null;
  const groups: string[] = [];
  let i = 3;
  while (i < s.length && s[i] === '{' && groups.length < 3) {
    let d = 0;
    let j = i;
    for (; j < s.length; j++) {
      if (s[j] === '{') d++;
      if (s[j] === '}') {
        d--;
        if (d === 0) break;
      }
    }
    groups.push(s.slice(i + 1, j));
    i = j + 1;
  }
  if (groups.length !== 3 || s.slice(i).trim()) return null;
  return { head: '', cond: groups[0]!, a1: groups[1]!, a2: groups[2]! };
}
function searchBb(thm: number, A: string, B: string, hyp: Hyp, maxExp: number): string[] | null {
  const ia = splitItems(A);
  const ib = splitItems(B);
  if (ia.length === ib.length && ia.length > 1) {
    const sp = (x: string) => x.replace(/\s+/g, '');
    const diff = ia.map((x, i) => i).filter((i) => sp(ia[i]!) !== sp(ib[i]!));
    if (diff.length === 1) {
      const t = diff[0]!;
      const pre = ia.slice(0, t);
      const post = ia.slice(t + 1);
      const inner = searchBb1(
        thm,
        joinItems([ia[t]!]),
        joinItems([ib[t]!]),
        hyp,
        maxExp,
        (s) => joinItems([...pre, ...splitItems(s), ...post])
      );
      return inner;
    }
  }
  return searchBb1(thm, A, B, hyp, maxExp, (s) => s);
}
function searchBb1(
  thm: number,
  A: string,
  B: string,
  hyp: Hyp,
  maxExp: number,
  outer: (s: string) => string
): string[] | null {
  const pa = bbParts(A);
  const pb = bbParts(B);
  if (!pa || !pb || pa.cond !== pb.cond) return null;
  const sp = (x: string) => x.replace(/\s+/g, '');
  const same1 = sp(pa.a1) === sp(pb.a1);
  const same2 = sp(pa.a2) === sp(pb.a2);
  if (same1 && same2) return null;
  if (!same1 && !same2) {
    const m1 = searchMids(thm, pa.a1, pb.a1, hyp, {
      maxExp,
      wrap: (it) => outer(`,\\Bb{${pa.cond}}{${joinItems(it)}}{${pa.a2}},`),
    });
    if (!m1) return null;
    const mid1 = outer(`,\\Bb{${pa.cond}}{${pb.a1}}{${pa.a2}},`);
    if (!just(thm, m1.length ? m1[m1.length - 1]! : outer(A), mid1, hyp)) return null;
    const m2 = searchMids(thm, pa.a2, pb.a2, hyp, {
      maxExp,
      wrap: (it) => outer(`,\\Bb{${pa.cond}}{${pb.a1}}{${joinItems(it)}},`),
    });
    if (!m2) return null;
    return [...m1, mid1, ...m2];
  }
  if (!same1) {
    return searchMids(thm, pa.a1, pb.a1, hyp, {
      maxExp,
      wrap: (it) => outer(`,\\Bb{${pa.cond}}{${joinItems(it)}}{${pa.a2}},`),
    });
  }
  return searchMids(thm, pa.a2, pb.a2, hyp, {
    maxExp,
    wrap: (it) => outer(`,\\Bb{${pa.cond}}{${pa.a1}}{${joinItems(it)}},`),
  });
}

const TEX = 'src/data/theorems/Theorems_of_Insert_Node_Function.tex';
const thm = parseInt(process.argv[2]!, 10);
const extra = (process.argv.find((a) => a.startsWith('--extra=')) ?? '--extra=').slice(8).split(';').filter(Boolean);
const apply = process.argv.includes('--apply');
const onlyHops = (process.argv.find((a) => a.startsWith('--hops=')) ?? '--hops=')
  .slice(7)
  .split(',')
  .filter(Boolean)
  .map(Number);
const noSearch = process.argv.includes('--nosearch');
const maxExp = parseInt((process.argv.find((a) => a.startsWith('--max=')) ?? '--max=1500').slice(6), 10);

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<string, unknown[]>;
const hasInd = hasInduction(thm);
const parts = hasInd ? ['base', 'then'] : ['flat'];

const manualPath = `engine/scripts/manual23-${thm}.json`;
const manualRaw: Record<string, string[]> = fs.existsSync(manualPath) ? JSON.parse(fs.readFileSync(manualPath, 'utf8')) : {};
const manual: Record<string, string[]> = {};
for (const [k, v] of Object.entries(manualRaw)) {
  const [a, b] = k.split('=>');
  manual[ensure(a!).replace(/\s+/g, '') + '=>' + ensure(b!).replace(/\s+/g, '')] = v;
}
type Fix = { part: string; hop: number; mids: string[] | null; A: string; B: string };
const fixes: Fix[] = [];
for (const part of parts) {
  const steps = stepsFor(thm, part);
  const hyp: Hyp = part === 'flat' ? null : hypFor(thm, 0);
  for (let i = 0; i < steps.length - 1; i++) {
    const A = steps[i]!;
    const B = steps[i + 1]!;
    if (just(thm, A, B, hyp)) continue;
    if (onlyHops.length && !onlyHops.includes(i)) continue;
    const mk = ensure(A).replace(/\s+/g, '') + '=>' + ensure(B).replace(/\s+/g, '');
    const mids =
      manual[mk] ?? (noSearch ? null : searchBb(thm, A, B, hyp, maxExp) ?? searchMids(thm, A, B, hyp, { maxExp, extra }));
    fixes.push({ part, hop: i, mids, A, B });
    console.log(`${part} hop ${i}: ${mids ? mids.length + ' mids' : 'NOT FOUND'}`);
    if (!mids) console.log(' A ' + A.trim() + '\n B ' + B.trim());
  }
}
fs.writeFileSync(`engine/scripts/out/ch23m-fix-${thm}.json`, JSON.stringify(fixes, null, 1));
if (!apply) process.exit(0);

// ---- apply to TeX ----
const text = fs.readFileSync(TEX, 'utf8');
const lineOffsets: number[] = [];
{
  let off = 0;
  for (const ln of text.split('\n')) {
    lineOffsets.push(off);
    off += ln.length + 1;
  }
}
const stmtLines: number[] = [];
{
  // replicate scripts/extract-proof-steps.js statement detection
  let inProof = false;
  text.split('\n').forEach((ln, i) => {
    const tr = ln.trim();
    if (!tr) return;
    if (tr.includes('\\begin{math}')) {
      inProof = true;
      return;
    }
    if (inProof && tr.includes('\\end{math}')) {
      inProof = false;
      return;
    }
    if (inProof) return;
    const a = ln.indexOf('\\[');
    const b = ln.lastIndexOf('\\]');
    if (a === -1 || b === -1 || b <= a) return;
    const content = ln.substring(a + 2, b);
    if (/,\s*\\Rq(\s*\\sim)?\s*,/.test(content) || /\s+\\Rq(\s*\\sim)?\s*,/.test(content)) stmtLines.push(i);
  });
}
const bs = lineOffsets[stmtLines[thm - 1]!]!;
const be = stmtLines[thm] != null ? lineOffsets[stmtLines[thm]!]! : text.length;
console.log('statement:', text.slice(bs, bs + 120).split('\n')[0]);
const block = text.slice(bs, be);
const norm = (s: string) => {
  s = s.trim().replace(/[\\\s]+$/, '').replace(/^(\\\\+\s*)+/, '').trim();
  if (!s.endsWith(',')) s += ',';
  if (!s.startsWith(',')) s = ',' + s;
  return s.replace(/\s+/g, ' ').trim();
};
function rqSplit(sec: string, base: number) {
  const re = /\s*\\+Rq(\s*\\sim)?\s*,/g;
  const steps: { expr: string; rqPos: number }[] = [];
  let last = 0;
  let rq = -1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(sec))) {
    steps.push({ expr: norm(sec.slice(last, m.index).replace(/^\s*\\+Rq\s*,?\s*/, '')), rqPos: rq });
    rq = base + m.index + m[0].indexOf('\\');
    last = m.index + m[0].length;
  }
  steps.push({ expr: norm(sec.slice(last).replace(/\\Ri\b/g, '')), rqPos: rq });
  return steps;
}
const secs: Record<string, { text: string; base: number }> = {};
if (hasInd) {
  const i1 = block.search(/premise\s*(\\;)?\s*1/);
  const i2 = block.search(/premise\s*(\\;)?\s*2/);
  const i3 = block.search(/conclusion/);
  secs['base'] = { text: block.slice(i1, i2), base: bs + i1 };
  const st = block.slice(i2, i3);
  const ri = st.search(/\\Ri\b/);
  secs['then'] = { text: st.slice(ri + 3), base: bs + i2 + ri + 3 };
} else {
  const b0 = block.indexOf('\\begin{math}');
  const b1 = block.indexOf('\\end{math}');
  secs['flat'] = { text: block.slice(b0 + 12, b1), base: bs + b0 + 12 };
}
const inserts: { pos: number; text: string }[] = [];
for (const f of fixes) {
  if (!f.mids) continue;
  const sec = secs[f.part]!;
  let steps = rqSplit(sec.text, sec.base);
  if (f.part === 'base') {
    // drop 'premise 1:' label text from first step
    steps[0]!.expr = norm(steps[0]!.expr.replace(/^,?\s*premise\s*(\\;)?\s*1:?/, ''));
  }
  const same = (x: string, y: string) => x.replace(/\s+/g, '') === y.replace(/\s+/g, '');
  let hk = -1;
  for (let k = 0; k + 1 < steps.length; k++) {
    if (same(steps[k]!.expr, f.A) && same(steps[k + 1]!.expr, f.B)) {
      if (hk < 0 || Math.abs(k - f.hop) < Math.abs(hk - f.hop)) hk = k;
    }
  }
  const s0 = steps[hk >= 0 ? hk : f.hop] ?? steps[0]!;
  const s1 = steps[(hk >= 0 ? hk : f.hop) + 1] ?? steps[0]!;
  if (hk < 0) {
    console.log('TeX mismatch', f.part, f.hop, '\n tex0', s0.expr, '\n path', f.A.trim(), '\n tex1', s1.expr, '\n path', f.B.trim());
    continue;
  }
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const useIf = /\\Bb\{if\(/.test(f.A);
  const fixIf = (m: string) => (useIf ? m.replace(/\\Bb\{(?!if\()([^{}]*)\}/g, '\\Bb{if($1)}') : m);
  const mid = f.mids.map((m) => `\\Rq${fixIf(m)}\\\\\\\\${eol}`).join('');
  inserts.push({ pos: s1.rqPos, text: mid });
}
inserts.sort((a, b) => b.pos - a.pos);
let out = text;
for (const ins of inserts) out = out.slice(0, ins.pos) + ins.text + out.slice(ins.pos);
fs.writeFileSync(TEX, out);
console.log('applied', inserts.length, 'inserts');









