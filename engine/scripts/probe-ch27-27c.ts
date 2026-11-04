import { just, ensure, fingerprint, hypFor, checkPath } from './ch27-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { theorems } from '../../src/data/theorems';

function j(a: string, b: string, hyp = hypFor(27)) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(27, A, B, hyp) ?? 'FAIL';
}

for (const r of theorems) {
  if (r.id.includes('recursive-function-rcpo') && /IsCpo/.test(r.leftSide) && /nPu|\\Pu/.test(r.leftSide + r.rightSide)) {
    console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
  }
}

console.log(
  'swap IsCpo nPu',
  j(',IsCpo(i;r),i \\nPu,', ',i \\nPu,IsCpo(i;r),')
);
console.log(
  'swap with In',
  j(',\\In \\Ps i,i \\nPu,IsCpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,')
);

// Full then path attempt
const hyp = hypFor(27);
const path = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  // need IsCpo before nPu
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
  // unfold Rcpo
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,Rcpo(i;r),',
  // move IsCpo after In Pn - need adjacency?
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),',
  // apply hyp: add i Pu, r Pu
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),i \\Pu,r \\Pu,',
  // reverse nsiin etc back
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),i \\Pu,r \\Pu,',
];
console.log('\nfull then');
checkPath(27, path.map(ensure), true, hyp);
