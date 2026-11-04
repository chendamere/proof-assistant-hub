import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = 'IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// after nPcr past nPu|In|iOn: Is(i;r)|nPu|In|iOn|nPcr|Pc|Is(r1)|Is|Rcpo
t(
  'Is↔nPu empty left',
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'then In left past Is? nPu|Is|In|iOn|nPcr → want In|nPu|Is',
  `,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In↔Is from nPu|Is|In',
  `,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In left past nPu|Is from Is|nPu|In via leapfrog In left',
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In left past nPu|Is to front from nPu|Is|In — In past Is leftward first',
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In↔nPu from nPu|In|Is',
  `,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'In leapfrog left past Is|nPu from Is|nPu|In|iOn|nPcr',
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
t(
  'MEGA In left past Is|nPu to get In|Is|nPu then nPu↔Is? Or In|nPu|Is directly',
  `,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`,
  `,\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,${tail}`
);
