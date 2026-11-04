import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPu past Is',
  ',i \\nPu,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,'
);
t(
  'nPu|nPcr|Is → Is past nPcr with nPu left',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'without nPu',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu after Is: Is|nPu|nPcr — wrong order',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,i \\On,Rcpo(i;r_10),'
);
t(
  'i nPc past Is',
  ',i \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r,'
);
t(
  'fold i nPc r, r Pu back to Is(i;r) when rPu past Rcpo — then only nPu left',
  ',i \\nPc r,r \\Pu,',
  ',IsCpo(i;r),'
);
