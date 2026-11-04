import { just, hypFor } from './ch27-lab.ts';

const hyp = hypFor(81, 0);
const L =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const R =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
console.log('with hyp', just(81, L, R, hyp));
console.log('no hyp', just(81, L, R, null));

const L2 =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,';
const R2 =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),';
console.log('minimal with hyp', just(81, L2, R2, hyp));
console.log('minimal no hyp', just(81, L2, R2, null));
