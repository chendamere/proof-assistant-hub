import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Pu|Cpo bare', ',r_10 \\Pu,Cpo(r_10),', ',Cpo(r_10),r_10 \\Pu,');
t(
  'Pu|Cpo|Is(r1)',
  ',r_10 \\Pu,Cpo(r_10),IsCpo(r_1;r),',
  ',Cpo(r_10),r_10 \\Pu,IsCpo(r_1;r),'
);
t(
  'Pu|Cpo|Rcpo(r1)',
  ',r_10 \\Pu,Cpo(r_10),Rcpo(r_1;r),',
  ',Cpo(r_10),r_10 \\Pu,Rcpo(r_1;r),'
);
t(
  'Pu|Is(r1)|Cpo',
  ',r_10 \\Pu,IsCpo(r_1;r),Cpo(r_10),',
  ',IsCpo(r_1;r),r_10 \\Pu,Cpo(r_10),'
);
t(
  'Pu|Is(r1)|Cpo then Pu past Cpo',
  ',IsCpo(r_1;r),r_10 \\Pu,Cpo(r_10),',
  ',IsCpo(r_1;r),Cpo(r_10),r_10 \\Pu,'
);
t(
  'Is(r1) past Cpo left = Cpo|Is(r1)→Is(r1)|Cpo',
  ',r_10 \\Pu,Cpo(r_10),IsCpo(r_1;r),',
  ',r_10 \\Pu,IsCpo(r_1;r),Cpo(r_10),'
);
