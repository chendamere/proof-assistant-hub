import { just, hypFor } from './ch27-lab.ts';
const h = hypFor(55, 3);
const tests = [
  [
    'iOn past Rcpoi from between',
    ',Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',Rcpo(j;r_2), Rcpo(i;r_1), i \\On,',
  ],
  [
    'then Rcpoi past Rcpoj',
    ',Rcpo(j;r_2), Rcpo(i;r_1), i \\On,',
    ',Rcpo(i;r_1), Rcpo(j;r_2), i \\On,',
  ],
  [
    'full context iOn past Rcpoi',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\On,Rcpo(i;r_1),',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),i \\On,',
  ],
  [
    'full then swap Rcpos',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),i \\On,',
    ',\\In \\Ps i,IsCpo(i;r_1),i \\nPu,Cpo(r_1),r_1 \\On,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),i \\On,',
  ],
];
for (const [n, a, b] of tests) console.log(n, just(55, a, b, h) ?? 'FAIL');
