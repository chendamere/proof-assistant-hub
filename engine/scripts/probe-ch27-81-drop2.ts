import { just, ensure, fingerprint as fp } from './ch27-lab';

const cases = [
  [',IsCpo(r_1;r),r_1 \\nPc r,', ',IsCpo(r_1;r),'],
  [',r_1 \\nPc r,IsCpo(r_1;r),', ',IsCpo(r_1;r),'],
  [',r_1 \\Ps r_10,r_1 \\nPc r,IsCpo(r_1;r),', ',r_1 \\Ps r_10,IsCpo(r_1;r),'],
  [
    ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_1 \\nPc r,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ],
];
for (const [a, b] of cases) {
  console.log(just(81, a!, b!, null) ?? 'FAIL', '|', a!.slice(0, 50));
}

// Alternate: unfold IsCpo, undup nPc, fold
const L =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_1 \\nPc r,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const R =
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
let cur = L;
function hop(a: string, b: string) {
  return just(81, a, b, null);
}
// unfold IsCpo -> nPc, r Pu (dup nPc)
{
  const mid =
    ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_1 \\nPc r,r_1 \\nPc r,r \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
  console.log('\nunfold', hop(cur, mid) ?? 'FAIL');
  // drop one nPc (identical undup?)
  const mid2 =
    ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_1 \\nPc r,r \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
  if (hop(cur, mid)) {
    console.log('undup', hop(mid, mid2) ?? 'FAIL');
    const mid3 =
      ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
    console.log('fold', hop(mid2, mid3) ?? 'FAIL', 'match', fp(mid3) === fp(R));
  }
}
