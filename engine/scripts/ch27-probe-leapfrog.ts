import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is(i;r) leapfrog nPcr|Is with Pu',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPu leapfrog Is(i;r)|nPcr|Is',
  ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_10 \\Pu,'
);
t(
  'Is(i;r) past Is with nPcr BETWEEN — impossible adjacent',
  'x',
  'x'
);
// Drop nPcr via undup: create second nPcr on right by... unfold Is(i;r10) gives i nPc r10 not r10 nPc r
// What about rcpo rule producing r10 nPc?
t(
  'expand something to r10 nPc',
  ',r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'Is unfold i;r10',
  ',IsCpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,'
);
// With two Pus (keep r10 Pu and unfold Is(i;r) giving r Pu): 
// Can we drop Rcpo with r10 Pu at end after parking, then Is past Pc with nPcr still left — still null.

// Try Bb derived for the exact mid-level swap we need
t(
  'derived exact target fragment',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'derived with full left',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'derived with Pu still',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);

// Maybe Is can move past Pc|Is(r1) as derived when Rcpo follows after drop Pu
t(
  'Is past Pc and Is(r1) as one derived',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'same with nPcr left',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'same with full left context',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
