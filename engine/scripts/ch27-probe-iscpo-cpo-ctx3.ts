import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t(
  'nPu after Cpo',
  ',IsCpo(i;r),Cpo(r),i \\nPu,r \\On,',
  ',Cpo(r),IsCpo(i;r),i \\nPu,r \\On,'
);
t(
  'exact mid state',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,i \\On,\\In \\Pn i,',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),IsCpo(i;r),i \\nPu,r \\On,i \\On,\\In \\Pn i,'
);
t(
  'no left IsCpo(r1)',
  ',r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,',
  ',r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),IsCpo(i;r),i \\nPu,r \\On,'
);
t(
  'no left at all, nPu after',
  ',IsCpo(i;r),Cpo(r),i \\nPu,',
  ',Cpo(r),IsCpo(i;r),i \\nPu,'
);
t(
  'nPu after Cpo no rOn',
  ',IsCpo(i;r),Cpo(r),i \\nPu,',
  ',Cpo(r),IsCpo(i;r),i \\nPu,'
);
t(
  'park nPu past rOn too',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\nPu,',
  ',Cpo(r),IsCpo(i;r),r \\On,i \\nPu,'
);
t(
  'nPu far right past iOn',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\On,i \\nPu,',
  ',Cpo(r),IsCpo(i;r),r \\On,i \\On,i \\nPu,'
);
t(
  'bare still',
  ',IsCpo(i;r),Cpo(r),',
  ',Cpo(r),IsCpo(i;r),'
);
