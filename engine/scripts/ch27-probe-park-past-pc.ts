import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const R = 'IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// after B2: nPcr|nPu|Is(i;r)|In|iOn|Is|Pc|Is(r1)|Rcpo
// Move iOn past Is then past Pc
t(
  '1 iOn↔Is',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,${R}`
);
t(
  '2 iOn past Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,${R}`
);
t(
  '3 In↔Is (after iOn parked)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,i \\On,${R}`
);
t(
  '4 In past Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,r_1 \\Pc r_10,i \\On,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,\\In \\Ps i,i \\On,${R}`
);
t(
  '5 Is(i;r)↔Is',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,\\In \\Ps i,i \\On,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,\\In \\Ps i,i \\On,${R}`
);
t(
  '5b Is(i;r)↔Is empty left only',
  `,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,`
);
t(
  '6 Is(i;r) past Pc with Is left — from Is|Is(i;r)|Pc',
  `,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  '7 nPu↔Is with Is(i;r) between? after5 fail; after clearing Is(i;r) right: nPcr|nPu|Is|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,`
);
t(
  '8 nPu past Pc',
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  '9 nPcr↔Is',
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,`
);
t(
  '10 nPcr past Pc',
  `,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  '11 Is past Pc|Is(r1) empty left',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);

// Alternate: leapfrog each blocker past Is|Pc in one step from B2
t(
  'L iOn past Is|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,${R}`
);
t(
  'L In past Is|Pc (In adj Is)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,\\In \\Ps i,i \\On,${R}`
);
t(
  'L Is(i;r) past Is|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,\\In \\Ps i,i \\On,${R}`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),\\In \\Ps i,i \\On,${R}`
);
t(
  'L nPu past Is|Pc',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,`
);
t(
  'L nPcr past Is|Pc',
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,`
);

// 63-pattern: park Is past Rcpo, drop Rcpo via thm-Rcpo-null with Pu contiguous?
// Check if we have Pu available - after seed we dropped Pu. State has no bare Pu.
// Maybe re-add Pu, use Rcpo-null to reorder?

// Also try Is leapfrog from after15 directly past everything to after Is(r1)
t(
  'MEGA Is from after15 past all to before Rcpo',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
t(
  'MEGA2 from B2 position',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),`
);
