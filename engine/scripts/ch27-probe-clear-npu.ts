import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const R = 'IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
// After parking In|iOn past Pc: nPcr|nPu|Is(i;r)|Is|Pc|In|iOn|Is(r1)|Rcpo
const mid = '\\In \\Ps i,i \\On,';

t(
  'a Is(i;r) left past nPcr|nPu',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,${mid}${R}`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,${mid}${R}`
);
t(
  'b nPcr past nPu|Is(i;r)|Is|Pc leapfrog',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,${mid}${R}`,
  `,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,${mid}${R}`
);
t(
  'c nPu|Is(i;r) swap',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`
);
t(
  'd after c: nPcr past Is(i;r)',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`
);
t(
  'e after c: nPu past Is',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,`
);
t(
  'f swap nPcr nPu then nPcr past Is(i;r)|Is|Pc',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,`
);
t(
  'g nPcr past Is(i;r)|Is|Pc from nPcr|Is(i;r)|Is|Pc',
  `,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,`
);
t(
  'h nPu past Is(i;r)|Is|Pc',
  `,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,`
);
t(
  'i Is(i;r) past Is|Pc empty left',
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  'j Is(i;r)↔Is then Is(i;r) past Pc — stepwise empty left',
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,`
);
t(
  'k nPu↔Is empty-ish: nPu|Is|Pc',
  `,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,`
);
t(
  'l nPu past Is|Pc empty left of nPu',
  `,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,IsCpo(r_1;r),`
);
t(
  'm from nPcr|nPu|Is|Pc: nPu past Is (nPcr left)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,`
);
t(
  'n from nPcr|nPu|Is|Pc: leapfrog nPu past Is|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,`
);
t(
  'o Is left past nPcr|nPu|Is(i;r) from parked state — re-B1',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,${mid}${R}`,
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,${mid}${R}`
);
t(
  'p then nPcr past Is? no Is at front; nPcr past nPu|Is(i;r)|Pc with Is at front: Is|nPcr|...',
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),i \\nPu,IsCpo(i;r),r_1 \\Pc r_10,r_10 \\nPc r,`
);
// Use rcpo-3: add Pu next to Is, drop something?
// Check rcpo-3 drop Is with Pu: 
t(
  'q add r10 Pu before Rcpo via rcpo-3 from Is|Pc|Is(r1)|Rcpo',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Rcpo(i;r_10),Cpo(r_10),`
);
t(
  'r drop Is via rcpo-3 with Pu at end area: Is|...|Pu|Rcpo → without Is',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Rcpo(i;r_10),`
);
t(
  's drop Is when Is|Pu contiguous before Rcpo',
  `,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Rcpo(i;r_10),`
);
