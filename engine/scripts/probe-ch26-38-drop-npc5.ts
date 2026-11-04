import { just, hypFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function find(a: string[], tok: string) {
  return a.findIndex((x) => kk(x) === kk(tok));
}

let cur =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\nPc r_1,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';
const R =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';

function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

// First undup (adjacent in original)
{
  const a = split(cur);
  const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
  a.splice(idxs[1]!, 1);
  go(join(a), 'undup1');
}
// Sym
{
  const a = split(cur);
  a[find(a, 'r_2 \\nPc r_1')] = 'r_1 \\nPc r_2';
  go(join(a), 'sym');
}
// Bubble the two r1 nPc r2 together
{
  let guard = 0;
  while (guard++ < 15) {
    const a = split(cur);
    const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
    if (idxs.length === 2 && idxs[1]! === idxs[0]! + 1) break;
    // move later one left
    const i = idxs[1]!;
    [a[i - 1], a[i]] = [a[i]!, a[i - 1]!];
    go(join(a), `bubble nPc together ${guard}`);
  }
}
{
  const a = split(cur);
  const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
  a.splice(idxs[1]!, 1);
  go(join(a), 'undup2');
}
console.log('match', kk(cur) === kk(R), hop(cur, R));
if (kk(cur) !== kk(R)) {
  // bubble
  let guard = 0;
  while (kk(cur) !== kk(R) && guard++ < 40) {
    const A = split(cur), B = split(R);
    const pos = new Map<string, number[]>();
    B.forEach((g, i) => {
      const k = kk(g);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!), k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0, u1 = used.get(k1) ?? 0;
      used.set(k0, u0 + 1);
      const p0 = pos.get(k0)?.[u0], p1 = pos.get(k1)?.[u1];
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (hop(cur, next)) {
          go(next, `swap ${i}`);
          swapped = true;
          break;
        }
      }
    }
    if (!swapped) break;
  }
}
console.log('final', kk(cur) === kk(R));
