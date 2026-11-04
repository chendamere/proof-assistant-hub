import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1)!;
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}
console.log('hypL', fp(hyp.leftSide));
console.log('hypR', fp(hyp.rightSide));
t('exact R→L', hyp.rightSide, hyp.leftSide);
t('exact L→R', hyp.leftSide, hyp.rightSide);
t('with iOn left of In',
  ',i \\On,' + hyp.rightSide,
  ',i \\On,' + hyp.leftSide);
t('with nPu after In',
  fp(hyp.rightSide).replace(',\\In \\Pn i,', ',\\In \\Pn i,i \\nPu,'),
  fp(hyp.leftSide).replace(',\\In \\Pn i,', ',\\In \\Pn i,i \\nPu,'));
t('with r10 Pu before Rcpo',
  fp(',\\In \\Pn i, IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu, Rcpo(i;r_10), r_1 \\Pc r_10, IsCpo(r_1;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_10),'),
  fp(',\\In \\Pn i, IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu, Rcpo(i;r), r_1 \\Pc r_10, IsCpo(r_1;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_10),'));
t('with nPc between Is',
  fp(',\\In \\Pn i, IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10), Rcpo(i;r_10), r_1 \\Pc r_10, IsCpo(r_1;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_10),'),
  fp(',\\In \\Pn i, IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10), Rcpo(i;r), r_1 \\Pc r_10, IsCpo(r_1;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_10),'));
