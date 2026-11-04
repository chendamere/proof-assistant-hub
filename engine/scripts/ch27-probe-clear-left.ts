import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const tail = '\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// after15: nPcr|nPu|Is(i;r)|Is|In|iOn|Pc|...
t(
  '1 nPu past Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),${tail}`,
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),${tail}`
);
t(
  '2 after1: nPcr past Is(i;r)',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),${tail}`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),${tail}`
);
t(
  '3 after1: nPu past Is',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),${tail}`,
  `,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,${tail}`
);
t(
  '4 swap nPcr|nPu first',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),${tail}`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),${tail}`
);
t(
  '5 after4: nPcr past Is(i;r)',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),${tail}`,
  `,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),${tail}`
);
t(
  '6 after4: nPu past nPcr? already adj; leapfrog nPu past Is(i;r)|Is',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),${tail}`,
  `,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,${tail}`
);
t(
  '7 leapfrog Is(i;r)|Is left past nPcr|nPu',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),${tail}`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,${tail}`
);
t(
  '8 leapfrog Is left past nPcr|nPu|Is(i;r)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),${tail}`,
  `,IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,IsCpo(i;r),${tail}`
);
t(
  '9 Is past In with Is(i;r) left — after15 adjacency Is|In',
  `,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r),\\In \\Ps i,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,`
);
t(
  '10 In past Is going left? In is right of Is',
  `,IsCpo(i;r_10),\\In \\Ps i,`,
  `,\\In \\Ps i,IsCpo(i;r_10),`
);
// Park nPcr|nPu to the RIGHT of Is|In|iOn|Pc — past Is then past In etc
t(
  '11 after nPu past Is(i;r): nPcr past Is(i;r) then both past Is?',
  `,r_10 \\nPc r,IsCpo(i;r),i \\nPu,IsCpo(i;r_10),\\In \\Ps i,`,
  `,IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),\\In \\Ps i,`
);
t(
  '12 nPu|Is leapfrog? after clearing',
  `,IsCpo(i;r),IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,r_1 \\Pc r_10,`,
  `,IsCpo(i;r_10),IsCpo(i;r),i \\nPu,r_10 \\nPc r,\\In \\Ps i,i \\On,r_1 \\Pc r_10,`
);
// Goal: empty left of Is(i;r)|Is
t(
  '13 park nPcr nPu between Is and In: from after15 via leapfrog Is left',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`
);
t(
  '14 then Is(i;r)↔Is with empty left, nPcr|nPu|In between Is and Pc',
  `,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),IsCpo(i;r),r_10 \\nPc r,i \\nPu,\\In \\Ps i,i \\On,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),`
);
