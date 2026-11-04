import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Cpo|Rcpo', ',Cpo(r),Rcpo(r_1;r),', ',Rcpo(r_1;r),Cpo(r),');
t('Cpo|rOn|Rcpo', ',Cpo(r),r \\On,Rcpo(r_1;r),', ',Rcpo(r_1;r),Cpo(r),r \\On,');
t('Is|Cpo|rOn|Rcpo', ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,');
t('Is|nPs|Cpo|rOn|Rcpo', ',IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,');
t('Is|nPs|Cpo|rOn|Rcpo|r1On', ',IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,', ',IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,');
t('Is|nPs|Cpo|rOn|Rcpo|r1On → park Cpo past both', ',IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,', ',IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,');
