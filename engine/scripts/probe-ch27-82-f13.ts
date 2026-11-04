import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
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
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show() {
  console.log(' ', split(cur).map(kk).join(' | '));
}
function swaps() {
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('  s', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// Unfold IsCpo(i_1)
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  go(join(n), 'unfold IsCpo(i_1)');
}
show();
swaps();

// Try move pieces right / IsCpo(i_2) left
{
  // In, nPc, Pu, IsCpo(i_2), ...
  // swap IsCpo(i_2) left past Pu and nPc?
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 'IsCpo(i_2) past Pu');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n = A.slice();
  [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
  go(join(n), 'IsCpo(i_2) past nPc');
}
show();

// Now fold IsCpo back at right position later — first bubble nPc+Pu right to before Rcpo
{
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
    // want both near Rcpo(i_1)
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i_1;r_10)'));
    if (iPu < 0 || iRc < 0) break;
    if (iPu === iRc - 1 || iPu === iRc - 2) break;
    // move Pu right
    if (iPu < iRc - 1) {
      const n = A.slice();
      [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
      if (!go(join(n), `PuR ${kk(A[iPu + 1]!)}`)) break;
    } else break;
  }
}
show();

// Also move nPc next to Pu
{
  let guard = 0;
  while (guard++ < 30) {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (iNpc < 0 || iPu < 0) break;
    if (Math.abs(iNpc - iPu) === 1) break;
    if (iNpc < iPu - 1) {
      const n = A.slice();
      [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
      if (!go(join(n), `nPcR ${kk(A[iNpc + 1]!)}`)) break;
    } else if (iNpc > iPu + 1) {
      const n = A.slice();
      [n[iNpc - 1], n[iNpc]] = [n[iNpc]!, n[iNpc - 1]!];
      if (!go(join(n), `nPcL`)) break;
    } else break;
  }
}
show();

// Fold
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_10'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const lo = Math.min(iNpc, iPu);
  if (Math.abs(iNpc - iPu) === 1) {
    const n = A.slice();
    n.splice(lo, 2, 'IsCpo(i_1;r_10)');
    go(join(n), 'fold');
  } else console.log('not adjacent', iNpc, iPu);
}
show();
console.log('match R?', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  // greedy
  let guard = 0;
  while (guard++ < 100 && fp(cur) !== fp(R)) {
    const A = split(cur);
    const B = split(R);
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
      if (!just(thm, cur, join(n), hyp)) continue;
      go(join(n), 'g');
      swapped = true;
      break;
    }
    if (!swapped) {
      console.log('greedy stuck');
      show();
      console.log('R', split(R).map(kk).join(' | '));
      break;
    }
  }
}
console.log('final match', fp(cur) === fp(R));
