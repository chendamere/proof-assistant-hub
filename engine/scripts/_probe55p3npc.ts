import { just, hypFor, fingerprint } from './ch27-lab.ts';
const hyp = hypFor(55, 3);
const L =
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),';
const R =
  ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,Rcpo(j;r_2),r_1 \\nPc r_2,i \\On,Rcpo(i;r_1),';
console.log('full', just(55, L, R, hyp) ?? 'FAIL');

// without Cpo(r1),r1 On
console.log(
  'no Cpo',
  just(
    55,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,Rcpo(j;r_2),r_1 \\nPc r_2,i \\On,Rcpo(i;r_1),',
    hyp
  ) ?? 'FAIL'
);

// without i On
console.log(
  'no iOn',
  just(
    55,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,Rcpo(j;r_2),r_1 \\nPc r_2,Rcpo(i;r_1),',
    hyp
  ) ?? 'FAIL'
);

// absorb i nPc into IsCj first
console.log(
  'absorb in context',
  just(
    55,
    L,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),',
    hyp
  ) ?? 'FAIL'
);
console.log(
  'absorb tilde context',
  just(
    55,
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,\\sim,IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),',
    hyp
  ) ?? 'FAIL'
);
