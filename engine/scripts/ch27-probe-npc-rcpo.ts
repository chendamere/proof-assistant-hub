import { just, hypFor } from './ch27-lab.ts';
const hyp = hypFor(81, 0);

console.log(
  'nPc|Rcpo → Rcpo|nPc alone',
  just(81, ',r_1 \\nPc r,Rcpo(r_1;r),', ',Rcpo(r_1;r),r_1 \\nPc r,', hyp) ?? 'null'
);
console.log(
  'nPc|Rcpo in context',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),r_1 \\nPc r,r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'with IsCpo before nPc',
  just(
    81,
    ',r_1 \\On,IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),',
    ',r_1 \\On,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\nPc r,',
    hyp
  ) ?? 'null'
);
// Move nPc left past r1On, rOn, Cpo, nPu to after Pc
console.log(
  'nPc past r1On',
  just(
    81,
    ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\nPc r,Rcpo(r_1;r),',
    ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\nPc r,r_1 \\On,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'DROP nPc with IsCpo far — unfold IsCpo bring nPc together undup?',
);
// Park nPc left: past Ons and Cpo to between Pc and nPu — then rcpo25 contiguous without nPc in block
console.log(
  'nPc past Cpo',
  just(
    81,
    ',r_1 \\nPu,Cpo(r),r_1 \\nPc r,r \\On,',
    ',r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,',
    hyp
  ) ?? 'null'
);
// Undup: we only have one nPc. Drop via bringing IsCpo next to it
console.log(
  'IsCpo left to nPc then drop',
  just(
    81,
    ',r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
    ',r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),IsCpo(r_1;r),r_10 \\On,',
    hyp
  ) ?? 'null'
);
console.log(
  'IsCpo past Rcpo from right via preRc style',
  just(
    81,
    ',r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
    ',r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),IsCpo(r_1;r),r_10 \\On,',
    hyp
  ) ?? 'null'
);
// Move IsCpo left to nPc
console.log(
  'IsCpo past r10On',
  just(
    81,
    ',r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),',
    ',r_1 \\nPc r,Rcpo(r_1;r),r_10 \\Pu,Cpo(r_10),IsCpo(r_1;r),r_10 \\On,',
    hyp
  ) ?? 'null'
);
console.log(
  'drop when IsCpo|nPc after moving IsCpo left past Rcpo to nPc',
  just(
    81,
    ',r_1 \\On,r_1 \\nPc r,IsCpo(r_1;r),Rcpo(r_1;r),',
    ',r_1 \\On,IsCpo(r_1;r),Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'nPc|IsCpo → IsCpo then drop',
  just(
    81,
    ',r_1 \\On,r_1 \\nPc r,IsCpo(r_1;r),Rcpo(r_1;r),',
    ',r_1 \\On,IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'then drop',
  just(
    81,
    ',r_1 \\On,IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),',
    ',r_1 \\On,IsCpo(r_1;r),Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
