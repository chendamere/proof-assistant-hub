import { just, hypFor } from './ch27-lab';
const thm = 81;
const hyp = hypFor(thm, 0);
console.log(
  'Pc past IsCpo',
  just(
    thm,
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
    hyp
  )
);
console.log(
  'IsCpo past Pc',
  just(
    thm,
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
    hyp
  )
);
// From In|nPc|nPu|Cpo|nPc_u|Pc|rPu fold then
console.log(
  'nPc_u past Pc',
  just(
    thm,
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\nPc r,r_1 \\Pc r_10,r \\Pu,',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,r_1 \\nPc r,r \\Pu,',
    hyp
  )
);
