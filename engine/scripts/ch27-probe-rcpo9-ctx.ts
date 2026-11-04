import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const core = ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),';
const coreR = ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,';
t('bare', core, coreR);
t('+Pc', core + 'r_1 \\Pc r_10,', coreR + 'r_1 \\Pc r_10,');
t('+nPcr', ',r_10 \\nPc r' + core, ',r_10 \\nPc r' + coreR);
t('+iOn', ',i \\On' + core, ',i \\On' + coreR);
t('+Is(i;r)', ',IsCpo(i;r)' + core, ',IsCpo(i;r)' + coreR);
t('+nPu', ',i \\nPu' + core, ',i \\nPu' + coreR);
t(
  '+nPcr+iOn',
  ',i \\On,r_10 \\nPc r' + core,
  ',i \\On,r_10 \\nPc r' + coreR
);
t(
  'full prefix',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r' + core + 'r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r' + coreR + 'r_1 \\Pc r_10,'
);
// Pu past Rcpo (r-20) in full ctx
t(
  'Pu past Rcpo bare',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'Pu past Rcpo full',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
// Wait Pu past Rcpo is same swap as Rcpo past Pu
// Is past Rcpo after drop Pu
t(
  'drop Pu full then Is past Rcpo',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is past Rcpo bare +nPcr',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),'
);
t(
  'Is past Rcpo +iOn',
  ',i \\On,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\On,Rcpo(i;r_10),IsCpo(i;r_10),'
);
