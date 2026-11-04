import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Ps to Pn', ',\\In \\Ps i,', ',\\In \\Pn i,');
t(
  'add iPu rPu with In Ps',
  ',\\In \\Ps i,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',\\In \\Ps i,IsCpo(i;r_10),Rcpo(i;r_10),i \\Pu,r_10 \\Pu,'
);
t('nPcr undup', ',r_10 \\nPc r,r_10 \\nPc r,', ',r_10 \\nPc r,');
t(
  'Is past Pc: nPcr|iOn|Is|Pc|Is(r1)|Rcpo',
  ',r_10 \\nPc r,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past Pc: iOn|Is|Pc|Is(r1)|Rcpo',
  ',i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
// After parking In nPu Is(i;r) iOn to RIGHT of Rcpo, only nPcr left
t(
  'Is past Pc: only nPcr left',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
// Guided: move nPcr past Is by first parking i nPc+rPu to RIGHT with nPcr moved left of everything?
// From unfold state nPcr|i nPc|r Pu|nPu|Is: move nPcr to AFTER Rcpo by bubbling through BOTTOM
// Cpo past On etc - can nPcr move past Cpo?
t('nPcr past Cpo', ',r_10 \\nPc r,Cpo(r_10),', ',Cpo(r_10),r_10 \\nPc r,');
t('nPcr past On', ',r_10 \\nPc r,r_10 \\On,', ',r_10 \\On,r_10 \\nPc r,');
t('nPcr past Rcpo(r1)', ',r_10 \\nPc r,Rcpo(r_1;r),', ',Rcpo(r_1;r),r_10 \\nPc r,');
t('nPcr past Os', ',r_10 \\nPc r,r_1 \\Os,', ',r_1 \\Os,r_10 \\nPc r,');
t('nPcr past Tm', ',r_10 \\nPc r,&Tm(r_10),', ',&Tm(r_10),r_10 \\nPc r,');
// get nPcr to end: need past Is first
t(
  'nPcr past Is with empty left and Pc Is(r1) Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);

// 63-style: keep r10 Pu, Is past Pu blocked by nPcr — first nPcr past Is while Pu present
t(
  'nPcr past Is with Pu Rcpo Pc, empty left',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'nPcr past Is with Pu, iOn left',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPcr past Is with Pu, full left In nPu Is iOn',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
