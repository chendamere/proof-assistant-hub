import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const cur =
  ',r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,r \\Pu,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t(
  'nPu past Is from ay stuck',
  cur,
  cur.replace('i \\nPu,IsCpo(i;r_10),', 'IsCpo(i;r_10),i \\nPu,')
);
t(
  'nPu past Is without rPu in middle',
  ',r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),\\In \\Ps i,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Is Pc Is(r1) Rcpo only, i nPc left',
  ',i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',i \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'nPu past Is Pc Is(r1) Rcpo, nPcr|i nPc left',
  ',r_10 \\nPc r,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
// Don't move rPu past Is before clearing left — keep rPu with i nPc for fold on the left
t(
  'fold left before moving: i nPc|r Pu with nPu between?',
  ',i \\nPc r,i \\nPu,r \\Pu,',
  ',IsCpo(i;r),i \\nPu,'
);
t(
  'nPu past rPu then fold',
  ',i \\nPc r,r \\Pu,i \\nPu,',
  ',i \\nPc r,i \\nPu,r \\Pu,'
);
t(
  'fold i nPc|r Pu',
  ',i \\nPc r,r \\Pu,',
  ',IsCpo(i;r),'
);
// Keep Is(i;r) folded: park entire Is(i;r) using Rcpo-null 63 pattern instead
// Get i Pu: from unfold we have r Pu — wrong index. 
// Drop Rcpo(i;r10) with r10 Pu at bare end, reorder Is past Pc without left clear? still need clear left.

// Try matchesDerivedBbTransition / library search for Is past Pc with nPcr left
t(
  'multi: nPcr|Is|Pc|Is(r1)|Rcpo → nPcr|Pc|Is(r1)|Is|Rcpo direct?',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
