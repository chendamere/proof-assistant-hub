import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
// after nPu past nPcr then past Is
t(
  'Is past nPcr with nPu right of Is',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past nPcr then Is',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),'
);
t(
  'nPu past Is after that',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'i nPc past nPcr',
  ',i \\nPc r,r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),'
);
t(
  'i nPc past Is',
  ',r_10 \\nPc r,i \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'Is past nPcr clean (nPc+nPu right)',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPc r,i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,i \\nPc r,i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'fold after parking: i nPc + r Pu → Is(i;r) with nPu in middle?',
  ',i \\nPc r,i \\nPu,r \\Pu,',
  ',IsCpo(i;r),i \\nPu,'
);
t(
  'fold contiguous nPc|Pu only',
  ',i \\nPc r,r \\Pu,',
  ',IsCpo(i;r),'
);
