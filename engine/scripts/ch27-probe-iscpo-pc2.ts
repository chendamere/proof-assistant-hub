import { just, hypFor } from './ch27-lab.ts';

const hyp = hypFor(81, 0);
const cases: [string, string, string][] = [
  [
    'nPu-nPc + Ons',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ],
  [
    'nPc-nPu + Ons',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ],
  [
    'nPu-nPc no Ons',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ],
  [
    'only rOn after',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r \\On,',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r \\On,',
  ],
  [
    'Pc then IsCpo (rev)',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r \\On,',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r \\On,',
  ],
  [
    'IsCpo past Pc before parking Ons',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ],
];

for (const [name, L, R] of cases) {
  console.log(name, just(81, L, R, hyp) ?? 'null');
}

// Can IsCpo cross rOn?
console.log(
  'IsCpo/rOn',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_1 \\Pc r_10,',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,IsCpo(r_1;r),r_1 \\On,r_1 \\Pc r_10,',
    hyp
  ) ?? 'null'
);
console.log(
  'IsCpo/r1On already known ok'
);
// Park Ons LEFT of IsCpo instead, then IsCpo past Pc
console.log(
  'Ons left then IsCpo|Pc',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
