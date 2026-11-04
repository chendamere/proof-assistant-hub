import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// stuck-ish: nPu|Is(r1)|nPcr|Is|Cpo|rOn|iOn|In|Pc|Is(i;r10)|...
t(
  'Is(r1) past nPcr',
  `,i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,${tail}`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,${tail}`
);
t(
  'Is(r1) past nPcr|Is|Cpo|rOn|iOn|In',
  `,i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,${tail}`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(r_1;r),r_1 \\Pc r_10,${tail}`
);
t(
  'Is(r1) past nPcr|Is|Cpo|rOn|iOn|In|Pc to before Is(i;r10)',
  `,i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),`
);
t(
  'Is(i;r) left past Cpo|rOn|iOn|In from after removing Is(r1)|Pc from left of it',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),`,
  `,i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),`
);
t(
  'Is(i;r) past Cpo',
  `,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,`,
  `,Cpo(r),IsCpo(i;r),r \\On,i \\On,\\In \\Pn i,`
);
t(
  'Is(i;r) leapfrog past Cpo|rOn|iOn|In',
  `,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),`,
  `,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),`
);
t(
  'from start: Is(i;r) left past nPcr|Pc|Is(r1)? no — Is(i;r) right of those',
  // start move Is(i;r) left past nPcr first? Is after nPcr
  `,i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),`,
  `,i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r),r_10 \\nPc r,Cpo(r),`
);
t(
  'Is(i;r) left past Pc|Is(r1)|nPu? ',
  `,i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r),r_10 \\nPc r,Cpo(r),`,
  `,i \\nPu,IsCpo(i;r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),`
);
