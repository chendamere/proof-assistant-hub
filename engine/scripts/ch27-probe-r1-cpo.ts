import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t('IsCpo(r1)|Cpo bare', ',IsCpo(r_1;r),Cpo(r),', ',Cpo(r),IsCpo(r_1;r),');
t(
  'IsCpo(i)|IsCpo(r1)|Cpo',
  ',IsCpo(i;r),IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(i;r),Cpo(r),IsCpo(r_1;r),'
);
t(
  'after swap IsCpos then Is(i)|Cpo',
  ',IsCpo(i;r),IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,',
  ',IsCpo(r_1;r),IsCpo(i;r),Cpo(r),r_1 \\Pc r_10,'
);
t(
  'Is(i)|Cpo with Is(r1) after Cpo',
  ',IsCpo(i;r),Cpo(r),IsCpo(r_1;r),',
  ',Cpo(r),IsCpo(i;r),IsCpo(r_1;r),'
);
t(
  'Is(r1) past Is(i)',
  ',IsCpo(r_1;r),IsCpo(i;r),Cpo(r),',
  ',IsCpo(i;r),IsCpo(r_1;r),Cpo(r),'
);
