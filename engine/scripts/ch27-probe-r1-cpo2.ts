import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t(
  'Is(r1)|Cpo|Pc',
  ',IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,',
  ',Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'Is(r1)|Cpo|Pc|nPc',
  ',IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,r_10 \\nPc r,',
  ',Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,'
);
t(
  'Is(r1)|Cpo|nPu',
  ',IsCpo(r_1;r),Cpo(r),i \\nPu,',
  ',Cpo(r),IsCpo(r_1;r),i \\nPu,'
);
t(
  'Is(i)|Is(r1)|Cpo|Pc',
  ',IsCpo(i;r),IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,',
  ',IsCpo(i;r),Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
// Park Pc further right past nPu before Is(r1)/Cpo
t(
  'Is(r1)|Cpo|nPu|Pc',
  ',IsCpo(r_1;r),Cpo(r),i \\nPu,r_1 \\Pc r_10,',
  ',Cpo(r),IsCpo(r_1;r),i \\nPu,r_1 \\Pc r_10,'
);
t(
  'Is(r1)|Cpo only nPu rOn after',
  ',IsCpo(r_1;r),Cpo(r),i \\nPu,r \\On,i \\On,',
  ',Cpo(r),IsCpo(r_1;r),i \\nPu,r \\On,i \\On,'
);
