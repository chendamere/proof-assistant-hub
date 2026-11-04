import { just, hypFor, checkPath, dumpFails } from './ch27-lab.ts';
const T = 55;

console.log('===== p2 then =====');
dumpFails(T, 'then', 2);

console.log('\n===== p3 base =====');
dumpFails(T, 'base', 3);

console.log('\n===== p3 then =====');
dumpFails(T, 'then', 3);

const hyp = hypFor(T, 3);
console.log('\nhyp L', hyp?.leftSide);
console.log('hyp R', hyp?.rightSide);

// Op/On path for p3
const path = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\On,i \\Op,i \\nPu,\\In \\Ps i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\Op,i \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\Op,i \\nPu,i \\On,\\In \\Ps i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\Op,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\Op,i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\Op,i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\On,i \\Op,i \\nPu,\\In \\Pn i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',i \\On,i \\Op,i \\nPu,\\In \\Pn i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\On,i \\nPu,i \\Op,\\In \\Pn i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\On,i \\nPu,\\In \\Pn i,i \\Op,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\On,\\In \\Pn i,i \\nPu,i \\Op,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',\\In \\Ps i,i \\On,i \\nPu,i \\Op,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',\\In \\Ps i,i \\On,i \\Op,i \\nPu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
];
console.log('\n--- p3 Op/On ---');
console.log('failAt', checkPath(T, path, true, hyp));

// p3 base mids
console.log('\n--- p3 base hops ---');
const baseTests: Array<[string, string, string]> = [
  [
    'b0',
    ',i \\Pu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),i \\Pu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ],
  [
    'b0b',
    ',IsCpo(i;r_1),i \\Pu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\Pu,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ],
  [
    'b0c',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\Pu,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,i \\Pu,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ],
  [
    'b0d',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,i \\Pu,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\Pu,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ],
  [
    'b0e',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\Pu,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(i;r_1),Rcpo(j;r_2),',
  ],
  [
    'b2a drop Rcpo(i) — need mid?',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'b2b',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(i;r_1),Rcpo(j;r_2),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),Rcpo(i;r_1),',
  ],
  [
    'b2c',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),Rcpo(i;r_1),',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
];
for (const [lab, a, b] of baseTests) console.log(lab, just(T, a, b) ?? 'FAIL');
