import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t('bare', ',IsCpo(i;r),Cpo(r),', ',Cpo(r),IsCpo(i;r),');
t('with rOn', ',IsCpo(i;r),Cpo(r),r \\On,', ',Cpo(r),IsCpo(i;r),r \\On,');
t('with rOn iOn', ',IsCpo(i;r),Cpo(r),r \\On,i \\On,', ',Cpo(r),IsCpo(i;r),r \\On,i \\On,');
t(
  'with full tail',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),',
  ',Cpo(r),IsCpo(i;r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),'
);
t(
  'Cpo past IsCpo to end (rev)',
  ',Cpo(r),IsCpo(i;r),',
  ',IsCpo(i;r),Cpo(r),'
);
// Park Cpo|Ons|Rcpo via fold first with nPu — need nPu adjacent
t(
  'fold with extras between nPu and Cpo',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Rcpo(i;r),'
);
// Can we fold if IsCpo is AFTER the block?
t(
  'fold IsCpo after block',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(i;r),',
  ',i \\nPu,Rcpo(i;r),IsCpo(i;r),'
);
t(
  'fold IsCpo before nPu',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Rcpo(i;r),'
);
