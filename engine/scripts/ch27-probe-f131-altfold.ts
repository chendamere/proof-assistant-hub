import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// After folding Cpo|rOn|iOn into Rcpo(i;r):
t(
  'drop r1 On with Rcpo(r1)',
  ',i \\nPu,Rcpo(i;r),Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',i \\nPu,Rcpo(i;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'r1 On past Rcpo(r1) into Cpo10?',
  ',Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'absorb r1 On into Cpo10|r10On',
  ',Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r_10),r_10 \\On,'
);
t(
  'expand Rcpo(r1) without nPu? get more then fold',
  ',Rcpo(r_1;r),r_1 \\On,',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),'
);

// Critical: can we fold Cpo|rOn|iOn when r1On/Rcpo(r1)/Cpo10 are between iOn and Rcpo(i)?
t(
  'fold with junk between iOn and Rcpo(i)',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(i;r),',
  ',i \\nPu,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(i;r),'
);
t(
  'fold contiguous only',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',i \\nPu,Rcpo(i;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);

// Reorder L to put i On in the Cpo|rOn slot (swap iOn with r1On path)
// L has i On early and r1 On late. Cpo|rOn mid.
t(
  'from L-like: move i On next to r On (past Rcpo(r1)|Cpo10|r10On)? i On is LEFT of Cpo',
  // L: ...|iOn|nPcr|Is|Pu|Rcpo(i10)|Pc|Is(r1)|Cpo|rOn|Rcpo(r1)|Cpo10|r10On|r1On
  // Actually L: In|nPu|Is(i;r)|iOn|nPcr|Is|Pu|Rcpo(i10)|Pc|Is(r1)|Cpo|rOn|Rcpo(r1)|Cpo10|r10On|r1On
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,i \\On,'
);

// After hyp Rcpo(i;r) replace Rcpo(i;r10), fold package at end before Rcpo(i;r)
t(
  'build fold zone: move Rcpo(i;r) left next to iOn after Cpo|rOn',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,Rcpo(i;r),',
  ',Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);
