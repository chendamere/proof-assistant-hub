import { just } from './ch27-lab';

const thm = 81;
const hyp = null;
const cur =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const a =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\Pc r_10,r_10 \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const b =
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\Pc r_10,r_10 \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const c =
  ',\\In \\Ps r_1,r_1 \\nPc r,IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\Pc r_10,r_10 \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
const d =
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\nPc r,r_1 \\nPu,Cpo(r),r \\On,r_1 \\Pc r_10,r_10 \\Pu,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
console.log('IsCpo past rOn', just(thm, cur, a, hyp));
console.log('IsCpo past Cpo', just(thm, a, b, hyp));
console.log('IsCpo past nPu', just(thm, b, c, hyp));
console.log('IsCpo past nPc', just(thm, c, d, hyp));
// also with then hyp
import { hypFor } from './ch27-lab';
const h = hypFor(81, 0);
console.log('with hyp past rOn', just(thm, cur, a, h));
console.log('with hyp past Cpo', just(thm, a, b, h));
console.log('with hyp past nPu', just(thm, b, c, h));
console.log('with hyp past nPc', just(thm, c, d, h));
