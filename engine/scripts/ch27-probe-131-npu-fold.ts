import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Step A: add r1 nPu at Is(r1)
t(
  'A add nPu at Is',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,'
);

// Step B: get r1On next to rOn — park Rcpo right of r1On first via rcpo-54 style
t(
  'B1 r1On past r10On',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_1 \\On,r_10 \\On,'
);
t(
  'B2 r1On past Cpo10',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_1 \\On,r_10 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,'
);
t(
  'B3 park Rcpo past r1On: ...|Rcpo|r1On → ...|r1On|Rcpo',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'B3b r1On past Rcpo with nPu left',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);

// Step C: nPu past Cpo? need nPu|Cpo|rOn|r1On|Rcpo
t(
  'C nPu already before Cpo. Fold!',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);

// Step D: drop nPu
t(
  'D drop nPu',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);

// Step E: Rcpo past Cpo10|r10On to match R
t(
  'E Rcpo past Cpo10|r10On',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\Os,&Tm(r_10),',
  ',IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Full L→R sketch if B3 works
t(
  'FULL from L-like after A+B+C+D+E',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
