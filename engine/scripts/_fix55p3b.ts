import { just, checkPath } from './ch27-lab.ts';
const T = 55;

// Full p3 base candidate
const base = [
  ',i \\Pu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),i \\Pu,IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\Pu,i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,i \\Pu,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,i \\Pu,r_1 \\nPc r_2,Rcpo(i;r_1),Rcpo(j;r_2),',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(i;r_1),Rcpo(j;r_2),',
  // drop Rcpo(i)
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  // reorder toward TeX 481 — gradual
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),i \\Pu,',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,Rcpo(j;r_2),r_1 \\nPc r_2,i \\Pu,',
  ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,',
  ',IsCpo(i;r_1),IsCpo(j;r_2),Rcpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,',
  ',IsCpo(i;r_1),Rcpo(j;r_2),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,',
];

console.log('--- partial base ---');
checkPath(T, base, true);

// Probe middle reorder from after drop to TeX 481 target
const midTests: Array<[string, string, string]> = [
  [
    'm1 IsCpo(j) past i nPc',
    ',IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),i \\nPc r_2,IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'm2',
    ',IsCpo(i;r_1),i \\nPc r_2,IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),i \\nPc r_2,j \\nPc r_1,IsCpo(j;r_2),r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'm3',
    ',IsCpo(i;r_1),i \\nPc r_2,j \\nPc r_1,IsCpo(j;r_2),r_1 \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'm4 to 481',
    ',IsCpo(i;r_1),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'm4a',
    ',IsCpo(i;r_1),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),j \\nPc r_1,i \\nPc r_2,r_1 \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'm4b',
    ',IsCpo(i;r_1),j \\nPc r_1,i \\nPc r_2,r_1 \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,i \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
  ],
  [
    'm4c',
    ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,i \\nPc r_2,IsCpo(j;r_2),i \\Pu,Rcpo(j;r_2),',
    ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ],
];
for (const [lab, a, b] of midTests) console.log(lab, just(T, a, b) ?? 'FAIL');

// After TeX 481-484, bubble Pu back
const end = [
  ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,i \\Pu,Rcpo(j;r_2),',
  ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),i \\Pu,',
  ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),i \\Pu,Rcpo(i;r_1),',
  ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,i \\Pu,Rcpo(j;r_2),Rcpo(i;r_1),',
  // bubble Pu left
  ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\Pu,i \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,i \\Pu,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',IsCpo(i;r_1),j \\nPc r_1,i \\Pu,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',IsCpo(i;r_1),i \\Pu,j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\Pu,IsCpo(i;r_1),j \\nPc r_1,r_1 \\nPc r_2,IsCpo(j;r_2),i \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  // restore atom order to match conclusion-ish
  ',i \\Pu,IsCpo(i;r_1),IsCpo(j;r_2),j \\nPc r_1,r_1 \\nPc r_2,i \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
  ',i \\Pu,IsCpo(i;r_1),IsCpo(j;r_2),i \\nPc r_2,j \\nPc r_1,r_1 \\nPc r_2,Rcpo(j;r_2),Rcpo(i;r_1),',
];
console.log('--- end ---');
checkPath(T, end, true);
