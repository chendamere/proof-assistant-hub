import { just, hypFor } from './ch27-lab.ts';

const hyp = hypFor(81, 0);
function t(name: string, L: string, R: string) {
  console.log(name, just(81, L, R, hyp) ?? 'null');
}

t(
  'min nPc nPu',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'min nPu nPc',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'min + r10Pu',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,'
);
t(
  'min + Rcpo',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),'
);
t(
  'min + rOn',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r \\On,',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),r \\On,'
);
t(
  'no In',
  ',r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'no nPc',
  ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'no nPu',
  ',\\In \\Ps r_1,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'no Cpo',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'only IsCpo Pc',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'Cpo IsCpo Pc',
  ',Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
t(
  'R target shape early',
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\nPc r,r_1 \\nPu,Cpo(r),',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPc r,r_1 \\nPu,Cpo(r),'
);
t(
  'R target IsCpo|Pc already',
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,IsCpo(r_1;r),'
);

// Target R for thenp0
const R =
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_10 \\Pu,r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
console.log('R fingerprint check done');

// Can we do Cpo past Pc when Ons after?
t(
  'Cpo|Pc with Ons after',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,r \\On,r_1 \\On,',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,r_1 \\On,'
);
t(
  'Cpo|Pc min',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r_1 \\Pc r_10,',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,r_1 \\Pc r_10,Cpo(r),'
);
