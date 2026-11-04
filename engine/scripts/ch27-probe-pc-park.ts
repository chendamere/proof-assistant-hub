import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t('Pc past iOn', ',r_1 \\Pc r_10,i \\On,', ',i \\On,r_1 \\Pc r_10,');
t('Pc past Rcpo', ',i \\On,r_1 \\Pc r_10,Rcpo(i;r_10),', ',i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,');
t(
  'Pc past iOn with Is nPcr left',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  'nPu past Is with nPcr left, Pc parked after Rcpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,i \\On,Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'nPu past Is with nPcr left, no Pc, iOn Rcpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Is with nPcr left ONLY (reconfirm)',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,'
);
t(
  'Is past nPcr with nPu right, Is(i;r) left',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,i \\On,Rcpo(i;r_10),'
);
t(
  'Is past nPcr clean after fold+park nPu, Is(i;r) left',
  ',IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r),i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,i \\On,Rcpo(i;r_10),'
);
t(
  'Is past nPcr no Is(i;r), nPu right of Is',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,i \\On,Rcpo(i;r_10),'
);
// 63 pattern: add Pu, drop Rcpo
t(
  'add r10 Pu before Rcpo (Is|Pu|Rcpo)',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'thm-Rcpo-null with Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'thm-Rcpo-null with Is|Pu|Rcpo full',
  ',i \\On,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',i \\On,IsCpo(i;r_10),r_10 \\Pu,IsCpo(r_1;r),'
);
