import { just, hypFor, fingerprint as fp, ensure, checkPath } from './ch27-lab';
import fs from 'fs';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 82;
const hyp = hypFor(thm, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const steps = ind.proofs[key][0].then.map(fp);
const L = steps[13],
  R = steps[14];
let cur = L;
const path = [L];
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}

{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  go(join(n), 'u');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 's1');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 's2');
}
while (true) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const nxt = A[iPu + 1]!;
  if (kk(nxt) === kk('Cpo(r_10)') || kk(nxt) === kk('Cpo( r_10)')) break;
  const n = A.slice();
  [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
  if (!go(join(n), 'Pu')) break;
}
while (true) {
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (Math.abs(iNpc - iPu) === 1) break;
  const n = A.slice();
  [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
  if (!go(join(n), 'nPc')) break;
}
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const lo = Math.min(iNpc, iPu);
  const n = A.slice();
  n.splice(lo, 2, 'IsCpo(i_1;r_10)');
  go(join(n), 'fold');
}
// rcpo-8
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  // IsCpo, Cpo, rOn -> Cpo, rOn, IsCpo
  const n = A.slice();
  n.splice(i, 3, A[i + 1]!, A[i + 2]!, A[i]!);
  go(join(n), 'rcpo-8');
}
// rcpo-12 IsCpo, i On -> i On, IsCpo
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'rcpo-12');
}
console.log('match', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  console.log('cur', split(cur).map(kk).join(' | '));
  console.log('R  ', split(R).map(kk).join(' | '));
  // greedy
  let g = 0;
  while (g++ < 50 && fp(cur) !== fp(R)) {
    const A = split(cur);
    const B = split(R);
    const pos = new Map<string, number[]>();
    B.forEach((t, i) => {
      const k = kk(t);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let ok = false;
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
      if (!just(thm, cur, join(n), hyp)) continue;
      go(join(n), 'g');
      ok = true;
      break;
    }
    if (!ok) break;
  }
}
console.log('final', fp(cur) === fp(R), 'path', path.length);
checkPath(thm, path, false, hyp);
