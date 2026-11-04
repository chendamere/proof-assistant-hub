import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Exact then0 transition 1055→1056
t(
  '1055→1056',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Ps r_10,r_10 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\nPu,r_10 \\On,r_1 \\On,r_1 \\Ps r_10,r_10 \\Pu,Rcpo(r_1;r),'
);
t(
  'minimal add r10nPu at Cpo10|On',
  ',Cpo(r_10),r_10 \\On,r_10 \\Pu,',
  ',Cpo(r_10),r_10 \\nPu,r_10 \\On,r_10 \\Pu,'
);
t(
  'Cpo10 alone add nPu',
  ',Cpo(r_10),',
  ',Cpo(r_10),r_10 \\nPu,'
);
t(
  'with r10 Pu',
  ',Cpo(r_10),r_10 \\Pu,',
  ',Cpo(r_10),r_10 \\nPu,r_10 \\Pu,'
);
t(
  'undup from Pu to nPu+Pu?',
  ',r_10 \\Pu,',
  ',r_10 \\nPu,r_10 \\Pu,'
);
t(
  'paradox style',
  ',r_10 \\Pu,',
  ',r_10 \\nPu,\\Ri,\\Rq,\\Or,'
);

// Pc → Ps
t('Pc→Ps', ',r_1 \\Pc r_10,', ',r_1 \\Ps r_10,');
t(
  'Pc→Ps with context',
  ',r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Ps r_10,r_10 \\nPc r,'
);
t(
  'add Ps keep Pc',
  ',r_1 \\Pc r_10,',
  ',r_1 \\Pc r_10,r_1 \\Ps r_10,'
);

// 1059→1060 transfer
t(
  '1059→1060',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_1 \\Ps r_10,r_10 \\nPu,r_10 \\On,r_1 \\On,r_10 \\Pu,Rcpo(r_1;r),',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_1 \\Ps r_10,r_1 \\nPu,r_10 \\On,r_1 \\On,r_10 \\Pu,Rcpo(r_1;r),'
);
