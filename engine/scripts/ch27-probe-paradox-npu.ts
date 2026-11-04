import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('paradox fwd', ',i \\Pu,', ',i \\nPu,\\Ri,\\Rq,\\Or,');
t('paradox rev', ',i \\nPu,\\Ri,\\Rq,\\Or,', ',i \\Pu,');
t('nPu to Pu bare', ',i \\nPu,', ',i \\Pu,');
t(
  'subnode Pb',
  ',i \\Pb r_1,',
  ',i \\nPu,i \\Ob t,t \\Pc r_1,t \\Os,'
);

// After fold zone assembled, try Od
t('Od create', ',r_1 \\Od m,', ',r_1 \\Od m,m \\nPu,');

// Is↔Cpo with various left contexts from alt131
t('Is↔Cpo bare', ',IsCpo(r_1;r),Cpo(r),', ',Cpo(r),IsCpo(r_1;r),');
t(
  'Is↔Cpo after Pc',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  ',r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),'
);
t(
  'Is↔Cpo after Rcpo10',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),'
);
t(
  'Is↔Cpo after Pu Rcpo Pc',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  ',r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),'
);
t(
  'Is↔Cpo after Is10 Pu Rcpo Pc',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),'
);
t(
  'Is↔Cpo only nPc between gone: Is|Cpo with nPc after Cpo',
  ',IsCpo(r_1;r),Cpo(r),r_1 \\nPc r,',
  ',Cpo(r),IsCpo(r_1;r),r_1 \\nPc r,'
);
