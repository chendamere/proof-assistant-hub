import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const after = 'r \\Pu,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10)';
t(
  'Is past nPcr full after, no left junk',
  `,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`,
  `,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`
);
t(
  'Is past nPcr + nPu left',
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`,
  `,i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`
);
t(
  'Is past nPcr + i nPc left',
  `,i \\nPc r,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`,
  `,i \\nPc r,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`
);
t(
  'Is past nPcr + both left',
  `,i \\nPc r,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`,
  `,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`
);
t(
  'Is past nPcr + both left, no after',
  `,i \\nPc r,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`,
  `,i \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`
);
t(
  'nPu past Is with Pc|iOn|Rcpo after (confirm null)',
  `,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`
);
t(
  'nPu past Is with Pc|iOn|Rcpo + after',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),${after},`
);
t(
  'nPu past Is with nPcr left + Pc only',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,`
);
t(
  'nPu past Is with nPcr left + Pc + iOn (no Rcpo)',
  `,r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,`
);
