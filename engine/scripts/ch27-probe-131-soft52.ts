import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// When does add nPu work?
t('nPu bare Is', ',IsCpo(r_1;r),', ',IsCpo(r_1;r),r_1 \\nPu,');
t(
  'nPu Is|Pc',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\nPu,'
);
t(
  'nPu Is|Cpo',
  ',IsCpo(r_1;r),Cpo(r),',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),'
);
t(
  'nPu Is|Cpo|rOn',
  ',IsCpo(r_1;r),Cpo(r),r \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,'
);
t(
  'nPu Is|Cpo|rOn|r1On',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,'
);
t(
  'nPu Is|Cpo|rOn|r1On|Cpo10',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,'
);

// Soft 52 after rcpo-54
t(
  '54 then soft 52',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,'
);
t(
  'soft 52 restore with Cpo after',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,'
);
t(
  'soft 52 restore at fold position',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,'
);

// r1On moves without Rcpo
t(
  'r1On past Cpo10 without Rcpo',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,'
);
t(
  'r1On past Cpo10|r10On leapfrog',
  ',IsCpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,'
);

// drop nPu after fold
t('drop nPu Is|nPu|Rcpo', ',IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),', ',IsCpo(r_1;r),Rcpo(r_1;r),');
t('drop nPu Is|nPu', ',IsCpo(r_1;r),r_1 \\nPu,', ',IsCpo(r_1;r),');
t('drop nPu Is|nPu|Cpo10', ',IsCpo(r_1;r),r_1 \\nPu,Cpo(r_10),', ',IsCpo(r_1;r),Cpo(r_10),');
