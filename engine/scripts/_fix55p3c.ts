import { just, checkPath } from './ch27-lab.ts';
const T = 55;

// Minimal p3 base: keep nPc order fixed; only Pu bubble + Rcpo drop/add
const base = [
  ',i \\Pu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),i \\Pu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\Pu,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,i \\Pu,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\Pu,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(i;r_1),Rcpo(j;r_2),',
  // drop Rcpo(i)
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  // move Rcpo(j) past Pu (like p2)
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,',
  // re-add Rcpo(i)
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,Rcpo(i;r_1),',
  // Rcpo(i) past Pu to sit after Rcpo(j)? or Pu past Rcpo(j)
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),Rcpo(i;r_1),',
  // bubble Pu left
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\Pu,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,i \\Pu,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\Pu,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',IsCpo(i;r_1),i \\Pu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\Pu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
];
console.log('failAt', checkPath(T, base, true));

// Check individual suspicious hops
const tests: Array<[string, string, string]> = [
  [
    'drop',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'Rcpo past Pu',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,',
  ],
  [
    'add Rcpo(i)',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,Rcpo(i;r_1),',
  ],
  [
    'Pu past Rcpo(j) with Rcpo(i) after',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,Rcpo(i;r_1),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),Rcpo(i;r_1),',
  ],
  [
    'alt: swap then Pu',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,Rcpo(i;r_1),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),i \\Pu,',
  ],
  [
    'alt2',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),i \\Pu,',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),Rcpo(i;r_1),',
  ],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b) ?? 'FAIL');
