import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is past Pc with Is(i;r) left, Is(r1)|Rcpo after',
  ',IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past Pc clear left',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is(i;r) past Is with Pc after',
  ',IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'Is(i;r) past Is with Pc|Is(r1)|Rcpo',
  ',IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is leapfrog Pc|Is(r1) with Is(i;r) left',
  ',IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is leapfrog Pc|Is(r1) clear left',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
// Move Is(i;r) left past iOn
t(
  'Is(i;r) past iOn leftward',
  ',i \\On,IsCpo(i;r),IsCpo(i;r_10),',
  ',IsCpo(i;r),i \\On,IsCpo(i;r_10),'
);
t(
  'iOn past Is(i;r)',
  ',i \\On,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r),i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,'
);
// From full: nPcr|nPu|In|iOn|Is(i;r)|Is|Pc|Is(r1)|Rcpo
// Bubble Is(i;r) left past iOn, In, nPu, nPcr
t(
  'Is(i;r) past iOn leftward full',
  ',i \\On,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r),i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
