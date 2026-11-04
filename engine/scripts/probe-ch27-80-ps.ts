import { just, ensure, stepsFor, fingerprint as fp } from './ch27-lab';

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

const s = stepsFor(80, 'base');
const L = s[1]!,
  R = s[2]!;
console.log('direct', just(80, L, R, null));
console.log('L', split(L).map(kk));
console.log('R', split(R).map(kk));
const A = split(L);
for (let pos = 0; pos <= A.length; pos++) {
  const n = A.slice();
  n.splice(pos, 0, 'r_1 \\Ps r_10');
  const j = just(80, L, join(n), null);
  if (j) console.log('add Ps at', pos, j, 'matchR', fp(join(n)) === fp(R));
}

// 196 rev: need Pu,Pu,Pc -> Pu,Pu,Ps? 196 is Ps->Pc with both Pu
// Try replace Pc with Ps then add Pc back
{
  const n = A.slice();
  const i = n.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  n[i] = 'r_1 \\Ps r_10';
  console.log('Pc->Ps', just(80, L, join(n), null));
}
// Try via 196: already have Pu Pu Pc - can we get Ps? 196 goes Ps->Pc, so reverse Pc->Ps
{
  // reverse of 196: i Pu, j Pu, i Pc j => i Pu, j Pu, i Ps j
  const n = A.slice();
  const i = n.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  n[i] = 'r_1 \\Ps r_10';
  const mid = join(n);
  console.log('196rev', just(80, L, mid, null));
  // then add Pc back next to Ps
  const B = split(mid);
  for (let pos = 0; pos <= B.length; pos++) {
    const n2 = B.slice();
    n2.splice(pos, 0, 'r_1 \\Pc r_10');
    const j = just(80, mid, join(n2), null);
    if (j) console.log('add Pc at', pos, j);
  }
}
