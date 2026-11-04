import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
// 1034→1035 style
t(
  '1034→1035',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'Pc→Ps with both Pus',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,'
);
t(
  'Pc→Ps with r10 Pu only',
  ',r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_10 \\Pu,'
);
t(
  'Pc→Ps with r1 Pu only',
  ',r_1 \\Pc r_10,r_1 \\Pu,',
  ',r_1 \\Ps r_10,r_1 \\Pu,'
);
t(
  'add Ps keep Pc with Pus',
  ',r_1 \\Pc r_10,r_1 \\Pu,r_10 \\Pu,',
  ',r_1 \\Pc r_10,r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,'
);
// connectivity rules
t(
  'from nPc+Pc',
  ',r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Ps r_10,r_10 \\nPc r,'
);
t(
  'our alt131 excerpt',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_10 \\Pu,',
  ',r_1 \\Ps r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_10 \\Pu,'
);
t(
  'with r10 Pu adjacent Pc',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Ps r_10,'
);
