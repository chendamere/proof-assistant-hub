import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Rcpo|Is|Pc|Is(r1)',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'Rcpo|Is|Pc|Is(r1) +nPcr left',
  ',r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),'
);
t(
  'full as fail',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),'
);
// Move Is(r1) away first — past Cpo or past Rcpo(r1) or left past Pc past Is past Rcpo
t(
  'Is(r1) past Cpo',
  ',IsCpo(r_1;r),Cpo(r_10),',
  ',Cpo(r_10),IsCpo(r_1;r),'
);
t(
  'Pc past Is(r1) already adjacent — move Is(r1) right past Cpo then On',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ',r_1 \\Pc r_10,Cpo(r_10),IsCpo(r_1;r),r_10 \\On,'
);
t(
  'then Is past Pc with Is(r1) not adjacent',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r_10),IsCpo(r_1;r),',
  ',Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r_10),IsCpo(r_1;r),'
);
// From Is|Pc|Is(r1)|Rcpo (path B): move Is(r1) right past Rcpo past Cpo
t(
  'Is(r1)|Rcpo|Cpo — Is(r1) past Rcpo already done; Is(r1) past Cpo?',
  ',IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),',
  ',Rcpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),'
);
t(
  'Is(r1) past Cpo with Rcpo left',
  ',Rcpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),',
  ',Rcpo(i;r_10),Cpo(r_10),IsCpo(r_1;r),'
);
// Target needs Is(r1) LEFT of Is10. So we need Is(r1) left of Pc|Is eventually.
// Move Is(r1) LEFT past Pc past Is10 past Rcpo while in Rcpo|Is|Pc|Is(r1) state
t(
  'Is(r1) past Pc leftward = Pc|Is(r1) → Is(r1)|Pc',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'with Rcpo left',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'then Is(r1) past Is10',
  ',Rcpo(i;r_10),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),IsCpo(r_1;r),IsCpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'then Is(r1) past Rcpo',
  ',Rcpo(i;r_10),IsCpo(r_1;r),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(r_1;r),Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'then Is past Pc with Is(r1) left of Rcpo',
  ',IsCpo(r_1;r),Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(r_1;r),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r_10),'
);
// Want final: Pc|Is(r1)|Is|Rcpo — different order of Is(r1) relative to Pc
