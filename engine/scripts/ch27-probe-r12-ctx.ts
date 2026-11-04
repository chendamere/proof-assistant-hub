import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('bare', ',Rcpo(r_1;r),r_1 \\On,', ',r_1 \\On,Rcpo(r_1;r),');
t('Is before', ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,', ',IsCpo(r_1;r),r_1 \\On,Rcpo(r_1;r),');
t('Cpo after', ',Rcpo(r_1;r),r_1 \\On,Cpo(r),', ',r_1 \\On,Rcpo(r_1;r),Cpo(r),');
t('Is before Cpo after', ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,', ',IsCpo(r_1;r),r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,');
t('R before', ',R(r_1),r_1 \\On,', ',r_1 \\On,R(r_1),');

// Park Is past Rcpo|r1On first
t('Is past Rcpo|r1On', ',IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,', ',Rcpo(r_1;r),r_1 \\On,IsCpo(r_1;r),');
t('then r1On past Rcpo', ',Rcpo(r_1;r),r_1 \\On,IsCpo(r_1;r),Cpo(r),', ',r_1 \\On,Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),');

// Use R-12 on R not Rcpo - check rule
import { theorems } from '../../src/data/theorems';
const r12 = theorems.find((x) => x.id === 'recursive-function-r-12-ijnj');
console.log('r12', r12?.leftSide, r12?.rightSide);
