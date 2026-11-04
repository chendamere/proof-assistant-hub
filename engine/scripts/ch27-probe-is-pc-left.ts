import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const R = 'IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// after B1+B2: nPcr|nPu|Is(i;r)|In|iOn|Is|Pc|Is(r1)|Rcpo
t(
  'Is↔Pc full left',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc no In|iOn',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc only Is(i;r)',
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc only nPcr|nPu',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc only nPu',
  `,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,i \\nPu,r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc only nPcr',
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc only In',
  `,\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,\\In \\Ps i,r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is↔Pc only iOn',
  `,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is leapfrog Is(i;r)|Pc with nPcr|nPu left',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),${R}`
);
t(
  'Is leapfrog past Pc|Is(r1)',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'Is leapfrog past Pc|Is(r1) with junk left',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);

// Clear In|iOn from left of Is|Pc after B2 by moving them past Is (rightward past Is toward Pc — they're LEFT of Is)
// After B2: ...|In|iOn|Is|Pc — move In past Is? In is left, so In↔Is swaps to put In right of Is
t(
  'In past Is (In left of Is)',
  `,\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,i \\On,IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,`
);
t(
  'In↔Is adjacent',
  `,\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,`
);
t(
  'iOn↔Is adjacent',
  `,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,`
);
t(
  'Is(i;r)↔Is adjacent with In|iOn|Pc after',
  `,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`
);
t(
  'Is(i;r)↔Is with empty left In|iOn between? no — Is(i;r)|Is|In|iOn|Pc empty left',
  `,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`
);

// From B2, move In|iOn right past Is then past Pc
t(
  'after B2-like: In↔Is',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,${R}`
);
t(
  'need In adj Is: swap In|iOn first then In↔Is',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),i \\On,IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,${R}`
);
