import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// From after In past Is(i;r): nPu|nPcr|Is(i;r)|In|iOn|Pc
t(
  'Is(i;r) left past nPcr|nPu from nPu|nPcr|Is',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`,
  `,IsCpo(i;r),i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'swap nPu|nPcr then Is left past nPcr|nPu|In',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`
);
t(
  'from Is(i;r)|nPcr|nPu|In|iOn|Pc: nPcr past nPu|In|iOn',
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`,
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'then In left past nPu|Is(i;r)? state Is|nPu|In|iOn|nPcr|Pc',
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In↔nPu then In left past Is',
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,IsCpo(i;r),\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In↔Is',
  `,IsCpo(i;r),\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'nPu past Is? In|Is|nPu|iOn|nPcr — want In|nPu|Is|iOn|nPcr',
  `,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'nPu↔Is with In left',
  `,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
// Direct from stuck: Is(i;r) left past nPcr with In|nPu left — null before
// Try Is(i;r) left past nPcr|nPu|In from after17-like after parking In right of Is via A1 only
t(
  'from after17 after Is past In only: nPcr|nPu|In|Is(i;r)|iOn — Is left past nPcr|nPu|In',
  `,r_10 \\nPc r,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,${tail}`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,${tail}`
);
