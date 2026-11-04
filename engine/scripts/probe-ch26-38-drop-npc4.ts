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

const L =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\nPc r_1,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';
const R =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,';

let cur = L;
function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) {
    console.log(' L', cur);
    console.log(' R', next);
    throw new Error(lab);
  }
  cur = next;
}

// Undup r1 nPc r2
{
  const a = split(cur);
  const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
  a.splice(idxs[1]!, 1);
  go(join(a), 'undup r1 nPc r2');
}

// Sym r2 nPc r1 => r1 nPc r2 — then undup again!
{
  const a = split(cur);
  a[find(a, 'r_2 \\nPc r_1')] = 'r_1 \\nPc r_2';
  go(join(a), 'sym r2 nPc r1');
}
{
  const a = split(cur);
  const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
  console.log('nPc count', idxs.length);
  a.splice(idxs[1]!, 1);
  go(join(a), 'undup again');
}

console.log('match', hop(cur, R) ?? (kk(cur) === kk(R) ? 'same' : 'reorder?'));
console.log('cur', cur);
console.log('R  ', R);
