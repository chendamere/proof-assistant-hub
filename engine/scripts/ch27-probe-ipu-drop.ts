import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}

// nPu → Pu?
t('nPu to Pu', ',i \\nPu,', ',i \\Pu,');
t('add i Pu', ',i \\nPu,IsCpo(i;r),', ',i \\nPu,i \\Pu,IsCpo(i;r),');
t('nPu|Pu undup?', ',i \\nPu,i \\Pu,', ',i \\Pu,');
t('Pu from On?', ',i \\On,', ',i \\Pu,i \\On,');

// Drop Rcpo(i;r10) with i Pu, then add r10 Pu, re-add Rcpo
t(
  'drop then have IsCpo',
  ',i \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),'
);
t(
  'add r10 Pu without Rcpo',
  ',i \\Pu,IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add Rcpo after IsCpo before r10Pu',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add Rcpo after r10Pu',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  're-add Rcpo 63-style after i Pu',
  ',i \\Pu,IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  're-add between i Pu and IsCpo',
  ',i \\Pu,IsCpo(i;r_10),',
  ',i \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),'
);

// How to get i Pu from i nPu in this theorem
t(
  'null-comparison nPu/Pu',
  ',i \\nPu,i \\Pu,',
  ',i \\nPu,'
);
t(
  'add Pu via rcpo-3 reverse on IsCpo(i;r) Rcpo(i;r)?',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\Pu,Rcpo(i;r),'
);
t(
  'add i Pu via rcpo-3 with IsCpo(i;r10) Rcpo(i;r10)',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),'
);

// Move Rcpo past Pc using rcpo-47, THEN rev rcpo-3 needs IsCpo contig with Rcpo
// Path: IsCpo|Rcpo|Pc → IsCpo|Pc|Rcpo (rcpo-47), move IsCpo past Pc?
t(
  'IsCpo(i;r10) past Pc with Rcpo after Pc',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'IsCpo past Pc bare end',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),'
);
