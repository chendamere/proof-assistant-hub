import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string) {
  console.log(n, just(81, L, R, hyp) ?? 'null');
}
t(
  'r10Pu|Rcpo(i;r10)',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'with Pc after',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
// Alternative path to R: add after moving Rcpo past Pc first?
t(
  'Rcpo past Pc first',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  'then rev rcpo-3 with Pc between? no — need contig',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\Pu,Rcpo(i;r_10),'
);
// Park Rcpo right of Pc, then... can't add
// Use: IsCpo|Rcpo -> add -> IsCpo|r10Pu|Rcpo, then move both past? 
// Or drop Rcpo temporarily, add Pu, re-add Rcpo on the other side of Pu

t(
  'drop Rcpo(i;r10) with r10 Pu? need i0 style — r10 Pu',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),'
);
t(
  'drop with i Pu for Rcpo(i;r10)? wrong index',
  ',i \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),',
  ',i \\Pu,IsCpo(i;r_10),'
);

// After add: move IsCpo past r10Pu (park), then? 
t(
  'IsCpo past r10Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
// Then rcpo-3 drop? No we want to keep Pu
// Move Rcpo left past IsCpo: r10Pu|Rcpo|IsCpo from r10Pu|IsCpo|Rcpo
t(
  'Rcpo past IsCpo after park',
  ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),',
  ',r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r_10),'
);
// Then r10Pu|Rcpo|IsCpo → want IsCpo|Rcpo|r10Pu — different

// Try IndependentItemReorder with more context removed
t(
  'full fail130 after add - only local',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),'
);
