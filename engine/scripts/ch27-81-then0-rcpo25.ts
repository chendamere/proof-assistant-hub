/**
 * Clear 81 thenp0 last fail via reverse nsiin + park tokens + rcpo-25 fold/expand.
 */
import fs from 'fs';
import { just, stepsFor, hypFor, fingerprint as fp, ensure, dumpFails, Hyp } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string, hyp: Hyp) {
  return just(81, a, b, hyp) ?? null;
}

function greedy(hyp: Hyp, start: string, target: string, max = 150): string[] | null {
  if (fp(start) === fp(target)) return [];
  let cur = start;
  const path: string[] = [];
  let guard = 0;
  while (fp(cur) !== fp(target) && guard++ < max) {
    const A = split(cur);
    const B = split(target);
    const pos = new Map<string, number[]>();
    B.forEach((g, i) => {
      const k = kk(g);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!),
        k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      if (!hop(cur, next, hyp)) continue;
      cur = fp(next);
      path.push(cur);
      swapped = true;
      break;
    }
    if (!swapped) {
      if (hop(cur, target, hyp)) {
        path.push(fp(target));
        return path.slice(0, -1);
      }
      return null;
    }
  }
  return fp(cur) === fp(target) ? path.slice(0, -1) : null;
}

const thm = 81;
const hyp = hypFor(thm, 0);
let steps = stepsFor(thm, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !hop(steps[i]!, steps[i + 1]!, hyp));
const L = steps[fi]!,
  R = steps[fi + 1]!;
const path: string[] = [];
let cur = L;
const go = (next: string, label?: string) => {
  if (!hop(cur, next, hyp)) {
    if (label) console.log(label, 'FAIL');
    return false;
  }
  if (label) console.log(label, 'ok');
  cur = fp(next);
  path.push(cur);
  return true;
};
const show = (s: string) => console.log(s, split(cur).map(kk).join(' | '));

// 1 reverse nsiin
{
  const A = split(cur);
  const n = A.slice();
  n.splice(4, 2, '\\In \\Ps r_1', 'r_1 \\On');
  if (!go(join(n), 'rev-nsiin')) throw new Error('rev');
}
show('after rev');

// 2 Target mid for rcpo-25: park In,IsCpo,Pc,r10Pu,Cpo10,r10On,nPc to the LEFT of nPu
// Desired before fold: In, IsCpo, Pc, r10Pu, Cpo10, r10On, nPc, nPu, Cpo, rOn, r1On, Rcpo
// Or: In, IsCpo, Pc, ..., nPu, Cpo, rOn, r1On, Rcpo  (nPc parked left too)

const midBeforeFold = join([
  '\\In \\Ps r_1',
  'IsCpo(r_1;r)',
  'r_1 \\Pc r_10',
  'r_10 \\Pu',
  'Cpo(r_10)',
  'r_10 \\On',
  'r_1 \\nPc r',
  'r_1 \\nPu',
  'Cpo(r)',
  'r \\On',
  'r_1 \\On',
  'Rcpo(r_1;r)',
]);
{
  const mids = greedy(hyp, cur, midBeforeFold, 200);
  if (!mids) {
    console.log('greedy to midBeforeFold failed');
    show('stuck');
    // try stepwise: first get In to front
  } else {
    for (const m of mids) if (!go(m)) throw new Error('mid');
    console.log('reached midBeforeFold', mids.length);
  }
}
show('mid');

// 3 rcpo-25 fold if present
{
  const A = split(cur);
  let folded = false;
  for (let i = 0; i + 4 < A.length; i++) {
    if (
      kk(A[i]!) === kk('r_1 \\nPu') &&
      kk(A[i + 1]!) === kk('Cpo(r)') &&
      kk(A[i + 2]!) === kk('r \\On') &&
      kk(A[i + 3]!) === kk('r_1 \\On') &&
      /^Rcpo\(r_1;r\)/.test(A[i + 4]!)
    ) {
      const n = A.slice();
      n.splice(i + 1, 3);
      if (!go(join(n), 'rcpo-25 fold')) throw new Error('fold25');
      folded = true;
      break;
    }
  }
  console.log('folded', folded);
}
show('after fold25');

// 4 greedy to R — but R still has Cpo cluster, so may need expand again
// First try direct greedy to R
{
  if (fp(cur) !== fp(R)) {
    const mids = greedy(hyp, cur, R, 200);
    if (mids) {
      for (const m of mids) if (!go(m)) break;
    }
  }
}
if (fp(cur) !== fp(R)) {
  // expand rcpo-25: nPu, Rcpo → nPu, Cpo, rOn, r1On, Rcpo
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    if (kk(A[i]!) === kk('r_1 \\nPu') && /^Rcpo\(r_1;r\)/.test(A[i + 1]!)) {
      const n = A.slice();
      n.splice(i + 1, 0, 'Cpo(r)', 'r \\On', 'r_1 \\On');
      go(join(n), 'rcpo-25 expand');
      break;
    }
  }
  show('after expand');
  const mids = greedy(hyp, cur, R, 200);
  if (mids) {
    for (const m of mids) if (!go(m)) break;
  }
  if (fp(cur) !== fp(R) && hop(cur, R, hyp)) go(R, 'direct');
}
console.log('atR', fp(cur) === fp(R), 'mids', path.length);
if (fp(cur) !== fp(R)) {
  console.log('cur', split(cur).map(kk).join(' | '));
  console.log('R  ', split(R).map(kk).join(' | '));
  process.exit(1);
}

steps.splice(fi + 1, 0, ...path.filter((p) => fp(p) !== fp(R)));
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) =>
  k.startsWith('Recursive_Function_Rcpo::81::')
)!;
ind.proofs[key][0].then = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));

// TeX sync
{
  const TEX = 'src/data/theorems/Recursive_Function_Rcpo.tex';
  let tex = fs.readFileSync(TEX, 'utf8');
  const re = /\\\[, IsCpo\(r_1;r\), r_1 \\Pc r_\{10\},[\s\S]*?induction\s*\\;\s*proof:/;
  const m = tex.match(re)!;
  const mathBegin = tex.indexOf('\\begin{math}', m.index! + m[0].length);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  const afterP2 = body.indexOf('\n', p2) + 1;
  const hypRegion = body.slice(afterP2, concl);
  const ri = hypRegion.search(/\\Ri\b/);
  const riLineEnd = hypRegion.indexOf('\n', ri);
  const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
  const fmt = (s: string) => fp(s).replace(/^,/, '').replace(/,$/, '');
  const lines = steps.map((s) => `\\Rq,${fmt(s)},\\\\`).join('\n');
  body = body.slice(0, afterP2) + hypHeader + '\n' + lines + '\n' + body.slice(concl);
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX, tex);
  console.log('synced TeX then0', steps.length);
}
const bak = JSON.parse(fs.readFileSync('engine/scripts/ch27-80-83-backup.json', 'utf8'));
bak['81:then:0'] = steps;
fs.writeFileSync('engine/scripts/ch27-80-83-backup.json', JSON.stringify(bak, null, 2));
console.log('dumpFails', dumpFails(thm, 'then', 0));
