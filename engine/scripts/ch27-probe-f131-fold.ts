import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t(
  'fold rcpo-25',
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'fold with Is before',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),'
);
t(
  'fold keeping Cpo10 after',
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ',r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'fold when Rcpo between rOn and r1On like L',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r_10),r_10 \\On,Rcpo(r_1;r),'
);
t(
  'reorder r1On next to rOn: Cpo|rOn|Rcpo|Cpo10|r10On|r1On → Cpo|rOn|r1On|Rcpo|...',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'r1On left past Cpo10|r10On|Rcpo',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);
t(
  'r1On past r10On',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_1 \\On,r_10 \\On,r_1 \\Os,'
);
t(
  'r1On past Cpo10',
  ',Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_1 \\On,r_10 \\On,r_1 \\Os,',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,r_1 \\Os,'
);
t(
  'r1On past Rcpo(r1)',
  ',Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On,r_1 \\Os,',
  ',Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\Os,'
);

// Create r1 Ps r10 from Pc?
t(
  'Pc to Ps?',
  ',r_1 \\Pc r_10,',
  ',r_1 \\Ps r_10,'
);
t(
  'Pc|Pu to Ps',
  ',r_1 \\Pc r_10,r_10 \\Pu,',
  ',r_1 \\Ps r_10,r_10 \\Pu,'
);
t(
  'add r1 Ps via library',
  ',r_1 \\Pc r_10,r_10 \\Pu,IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),'
);

// r10 Pu → r10 nPu?
t(
  'Pu to nPu',
  ',r_10 \\Pu,',
  ',r_10 \\nPu,'
);
t(
  'dup Pu then nPu?',
  ',Cpo(r_10),r_10 \\On,r_10 \\Pu,',
  ',Cpo(r_10),r_10 \\nPu,r_10 \\On,r_10 \\Pu,'
);
t(
  'rcpo expand Cpo10 for nPu',
  ',Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
  ',Cpo(r_10),r_10 \\nPu,r_10 \\On,Rcpo(r_1;r),'
);

// Transfer i nPu → r1 nPu with i Ps r1
t(
  'i nPu transfer',
  ',i \\Ps r_1,i \\nPu,',
  ',i \\Ps r_1,r_1 \\nPu,'
);
t(
  'add i Ps r1',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),',
  ',\\In \\Ps i,i \\nPu,i \\Ps r_1,IsCpo(i;r),'
);
