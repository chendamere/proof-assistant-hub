import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('Rcpo-null r1', ',r_1 \\Pu,Rcpo(r_1;r),', ',r_1 \\Pu,');
t('Rcpo-null r wrong', ',r \\Pu,Rcpo(r_1;r),', ',r \\Pu,');
t('with Is before', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t(
  'Is|r1Pu|Rcpo|Cpo',
  ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,',
  ',IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,'
);
t('soft-3 first Pu', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),');
t('soft-3 second Pu', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),');
t('R-i-result on Is', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\Pu,');
t('R-i-result on Rcpo', ',Rcpo(r_1;r),', ',Rcpo(r_1;r),r_1 \\Pu,');
t('52 soft drop', ',IsCpo(r_1;r),Rcpo(r_1;r),', ',IsCpo(r_1;r),');
t('52 soft add', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),');

// Park Is past Rcpo (spoirsim), get Pu|Rcpo at left of remaining?
t(
  'Is past Rcpo contiguous',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,',
  ',Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),r \\On,'
);
t(
  'after park: need r1 Pu before Rcpo at formula start of match',
  ',r_1 \\Pc r_10,Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,',
  ',r_1 \\Pc r_10,r_1 \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,'
);

// Add r10 nPu, soft nPs, convert...
// Soft add r1 nPs, soft add r Pu, get r1 Ps via undup?
// Look for nPs/Ps flip rules

// Alternative: fold using i nPu path after hyp swap Rcpo(i;r)
// L has Rcpo(i;r10). Hyp: Rcpo(i;r)↔Rcpo(i;r10) with In Pn.
// We have In Ps. Need In Pn for hyp.
t(
  'In Ps → In Pn with i On',
  ',\\In \\Ps i,i \\On,',
  ',\\In \\Pn i,i \\On,'
);
t(
  'nsiin reverse',
  ',\\In \\Ps i,i \\On,',
  ',\\In \\Pn i,i \\On,'
);

// After In Pn: hyp Rcpo(i;r10)→Rcpo(i;r), then fold i nPu|Cpo|rOn|iOn|Rcpo(i)
// But L has Cpo(r)|rOn next to Rcpo(r1) not Rcpo(i). Need rearrange.
t(
  'hyp after In Pn',
  ',\\In \\Pn i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',\\In \\Pn i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r),'
);
