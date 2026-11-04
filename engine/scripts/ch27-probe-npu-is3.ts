import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'Is past nPu with nPcr left (swap)',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past Pc',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,i \\On,Rcpo(i;r_10),'
);
t(
  'nPu past iOn',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\nPu,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,i \\nPu,Rcpo(i;r_10),'
);
t(
  'nPu past Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,i \\nPu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),i \\nPu,'
);
// get nPu next to Is without nPcr: move nPcr right past everything first?
t(
  'nPcr past Is bare',
  ',r_10 \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'nPcr past Is with Pc iOn Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'
);
// from start: move i nPc and nPu past Rcpo via long bubble
t(
  'i nPc past nPu',
  ',i \\nPc r,i \\nPu,',
  ',i \\nPu,i \\nPc r,'
);
t(
  'nPu past Is bare (confirm)',
  ',i \\nPu,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,'
);
t(
  'nPu past Is with only Pc after',
  ',i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,'
);
t(
  'nPu past Is with nPcr LEFT only',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,'
);
t(
  'nPu past Is with iOn left? ',
  ',i \\On,i \\nPu,IsCpo(i;r_10),',
  ',i \\On,IsCpo(i;r_10),i \\nPu,'
);
