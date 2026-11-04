import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const after = 'IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10)';
// bubble i nPc right toward r Pu
t('i nPc past nPu', ',i \\nPc r,i \\nPu,', ',i \\nPu,i \\nPc r,');
t('i nPc past nPcr', ',i \\nPu,i \\nPc r,r_10 \\nPc r,IsCpo(i;r_10),', ',i \\nPu,r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),');
t(
  'i nPc past Is w/ full',
  `,i \\nPu,r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),r \\Pu,${after},`,
  `,i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),r \\Pu,${after},`
);
t(
  'i nPc past Is bare-ish',
  `,r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`,
  `,r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`
);
t(
  'i nPc past Pc',
  `,IsCpo(i;r_10),i \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),r \\Pu,`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPc r,i \\On,Rcpo(i;r_10),r \\Pu,`
);
t(
  'i nPc past iOn',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPc r,i \\On,Rcpo(i;r_10),r \\Pu,`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,i \\nPc r,Rcpo(i;r_10),r \\Pu,`
);
t(
  'i nPc past Rcpo',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,i \\nPc r,Rcpo(i;r_10),r \\Pu,`,
  `,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),i \\nPc r,r \\Pu,`
);
t(
  'fold i nPc | r Pu',
  `,Rcpo(i;r_10),i \\nPc r,r \\Pu,IsCpo(r_1;r),`,
  `,Rcpo(i;r_10),IsCpo(i;r),IsCpo(r_1;r),`
);
// reverse: bubble r Pu left
t(
  'rPu past Rcpo leftward',
  `,i \\On,Rcpo(i;r_10),r \\Pu,`,
  `,i \\On,r \\Pu,Rcpo(i;r_10),`
);
t(
  'rPu past iOn leftward',
  `,r_1 \\Pc r_10,i \\On,r \\Pu,Rcpo(i;r_10),`,
  `,r_1 \\Pc r_10,r \\Pu,i \\On,Rcpo(i;r_10),`
);
t(
  'rPu past Pc leftward',
  `,IsCpo(i;r_10),r_1 \\Pc r_10,r \\Pu,i \\On,Rcpo(i;r_10),`,
  `,IsCpo(i;r_10),r \\Pu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`
);
t(
  'rPu past Is leftward',
  `,r_10 \\nPc r,IsCpo(i;r_10),r \\Pu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`,
  `,r_10 \\nPc r,r \\Pu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),`
);
