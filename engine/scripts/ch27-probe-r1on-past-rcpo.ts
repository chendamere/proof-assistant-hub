import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('r1On past Rcpo contiguous',
  ',Rcpo(r_1;r),r_1 \\On,',
  ',r_1 \\On,Rcpo(r_1;r),');
t('r1On past Rcpo with Cpo|rOn left',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),');
t('r1On past Rcpo with Is left',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),');
t('after moving r1On next to Rcpo: fold needs nPu',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),');

// Duplicate r10 Pu then? 
t('undup r10 Pu',
  ',r_10 \\Pu,',
  ',r_10 \\Pu,r_10 \\Pu,');
t('soft-3 add second r10 Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,r_10 \\Pu,Rcpo(i;r_10),');

// soft add r1 nPs r10 mid with Is — earlier mid null for nPs r10. Try nPs r with mid
t('soft mid nPs r',
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),');
t('soft mid nPs r full',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),');

// Once have r1On past Rcpo, soft add nPu at Is bare-style won't work. Cpo-property r nPu + need Ps.
// soft mid nPs + Cpo-prop r nPu + ??? 
t('nPs + r nPu → r1 nPu?',
  ',r_1 \\nPs r,r \\nPu,',
  ',r_1 \\nPs r,r_1 \\nPu,');
t('nPs + r nPu → Ps + transfer',
  ',r_1 \\nPs r,r \\nPu,',
  ',r_1 \\Ps r,r_1 \\nPu,');
