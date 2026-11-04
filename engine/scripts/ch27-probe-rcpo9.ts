import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
const midL = ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),';
const midR = ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,';

t('bare', midL, midR);
t('left nPcr', ',r_10 \\nPc r' + midL.slice(0, -1).slice(1) + ',', ',r_10 \\nPc r' + midR.slice(0, -1).slice(1) + ',');
// fix properly:
t('left nPcr v2', ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,');
t('left iOn', ',i \\On,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',i \\On,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,');
t('left Is(i;r)', ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,');
t('left i nPu', ',i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',i \\nPu,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,');
t('left In', ',\\In \\Ps i,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', ',\\In \\Ps i,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,');
t('right &Tm', ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),&Tm(r_10),', ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,&Tm(r_10),');
t('right Os', ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Os,', ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Os,');
t('right r1On', ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\On,', ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\On,');
t('right Cpo10', ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),', ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,Cpo(r_10),');

// Drop Rcpo, swap, re-add: need i Pu. Can we get i Pu from IsCpo(i;r) via rcpo-3?
t('rcpo-3 on IsCpo(i;r) add r Pu', ',IsCpo(i;r),', ',IsCpo(i;r),r \\Pu,');
t('rcpo-3 on IsCpo(i;r) add i Pu', ',IsCpo(i;r),', ',IsCpo(i;r),i \\Pu,');
t('rcpo-3 Is(i;r10) add i Pu', ',IsCpo(i;r_10),', ',IsCpo(i;r_10),i \\Pu,');

// After null drop of Rcpo(i;r10) with iPu, add r10 Pu via rcpo-3, re-add Rcpo
t(
  'after drop: add r10Pu then re-add Rcpo with iPu',
  ',i \\Pu,IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'add r10Pu next to Is no iPu',
  ',IsCpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add: iPu|Is|r10Pu -> iPu|Is|Rcpo|r10Pu',
  ',i \\Pu,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add: Is|iPu|r10Pu -> Is|iPu|Rcpo|r10Pu',
  ',IsCpo(i;r_10),i \\Pu,r_10 \\Pu,',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  're-add then swap iPu away: Is|Rcpo|r10Pu from Is|iPu|Rcpo|r10Pu by moving iPu left',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),r_10 \\Pu,',
  ',i \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
