import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPu past Is with nPcr left AND Is|Pu contig',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPu past nPcr then past Is with Pu',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\Pu,'
);
t(
  'Is past nPcr with ONLY nPu left, Is|Pu',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);
// Two-step: Is(i;r) already past Is. Move nPcr past Is via Is past nPcr by first moving nPu past everything using unfold of something else?

// What if we leapfrog Is past nPcr|nPu? from nPu|nPcr|Is — swap to Is first?
t(
  'Is leapfrog left past nPcr with nPu further left',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,'
);
t(
  'Is leapfrog past nPu|nPcr',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'Is leapfrog past nPu|nPcr| with Is(i;r) after',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),'
);
