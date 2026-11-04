import { just, ensure, fingerprint as fp } from './ch27-lab';

const L =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_1 \\nPc r,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const R =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
console.log('direct', just(81, L, R, null));
console.log('fp equal?', fp(L) === fp(R));

// bubble nPc next to IsCpo then drop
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

let cur = L;
{
  const A = split(cur);
  // nPc at 4, IsCpo at 5 — already adjacent!
  A.splice(4, 1);
  console.log('drop nPc', just(81, cur, join(A), null));
  console.log('match R', fp(join(A)) === fp(R));
}
// try swap nPc past IsCpo first then drop
{
  const A = split(L);
  [A[4], A[5]] = [A[5]!, A[4]!];
  const mid = join(A);
  console.log('swap', just(81, L, mid, null));
  if (just(81, L, mid, null)) {
    const B = split(mid);
    B.splice(
      B.findIndex((x) => kk(x) === 'r_1\\nPcr'),
      1
    );
    console.log('then drop', just(81, mid, join(B), null), 'match', fp(join(B)) === fp(R));
  }
}
