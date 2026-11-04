import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const core = ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),';
const coreR = ',Rcpo(i;r_10),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,';
t('bare', core, coreR);
t('+Cpo', core + 'Cpo(r_10),', coreR + 'Cpo(r_10),');
t('+nPcr', ',r_10 \\nPc r' + core, ',r_10 \\nPc r' + coreR);
t('+iOn', ',i \\On' + core, ',i \\On' + coreR);
t('+Is(i;r)', ',IsCpo(i;r)' + core, ',IsCpo(i;r)' + coreR);
t('+nPu', ',i \\nPu' + core, ',i \\nPu' + coreR);
t('+In', ',\\In \\Psi' + core, ',\\In \\Psi' + coreR);
t('+nPcr+Cpo', ',r_10 \\nPc r' + core + 'Cpo(r_10),', ',r_10 \\nPc r' + coreR + 'Cpo(r_10),');
t(
  '+iOn+nPcr+Cpo',
  ',i \\On,r_10 \\nPc r' + core + 'Cpo(r_10),',
  ',i \\On,r_10 \\nPc r' + coreR + 'Cpo(r_10),'
);
t(
  'iOn between nPcr and Rcpo',
  ',r_10 \\nPc r,i \\On,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\nPc r,i \\On,Rcpo(i;r_10),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
// Move Is(r1) right past Cpo first so Pc|Cpo|...|Is(r1), then Is past Pc?
t(
  'Is(r1) past Cpo from Rcpo|Is|Pc|Is(r1)|Cpo',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r_10),IsCpo(r_1;r),'
);
t(
  'then Is past Pc',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r_10),IsCpo(r_1;r),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r_10),IsCpo(r_1;r),'
);
// nPu past Rcpo then Is past Pc
t(
  'nPu|Rcpo|Is|Pc|Is(r1) Is past Pc — Is(r1) blocks',
  ',i \\nPu,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',i \\nPu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
