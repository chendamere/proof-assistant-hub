import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
t(
  'nPc|Pu|Rcpo → nPc|Rcpo|Pu',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPc r_10,Rcpo(i;r_10),r_10 \\Pu,'
);
t(
  'nPc|Pu|Rcpo|Pc',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPc r_10,Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,'
);
t(
  'Is|nPc|Pu|Rcpo (rcpo39)',
  ',IsCpo(i;r_10),i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r_10,Rcpo(i;r_10),r_10 \\Pu,'
);
// j must match: j nPc and j Pu — i nPc with r_10 Pu won't match j
t(
  'Is|r10nPc|r10Pu|Rcpo',
  ',IsCpo(i;r_10),r_10 \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r_10,Rcpo(i;r_10),r_10 \\Pu,'
);
// After unfold Is10 we get i nPc r_10 not r_10 nPc r_10!
// Can we convert i nPc r_10 to r_10 nPc r_10? Or get r_10 nPc r_10 another way?

t(
  'i nPc → r10 nPc via Ps?',
  ',i \\Ps r_10,i \\nPc r_10,',
  ',i \\Ps r_10,r_10 \\nPc r_10,'
);

// Dup path: unfold, dup Pu, fold → Is|Pu|Rcpo; then unfold AGAIN differently?
// Or: have Is|nPcr|Rcpo (existing r_10 nPc r LEFT of Is) — wrong r
// Create r_10 nPc r_10 via connectivity from r_10 nPc r?

t(
  'change nPc target r→r_10',
  ',r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r_10,IsCpo(i;r_10),'
);

// Use existing r_10 nPc r with IsCpo(i;r) and Rcpo(i;r) — wrong Rcpo index

// Park Pc, get bare Is|Pu|Rcpo with ONLY those three for rcpo-9 false friend?
t(
  'only three tokens Pu past Rcpo',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);

// Drop everything else via moving to hyp? no

// null path: get i Pu from undup of something
// i nPu + create i Pu via theorems-of-node-null-comparison undup reverse?
t('undup rev iPu', ',i \\Pu,', ',i \\Pu,i \\Pu,');
t('undup rev inPu', ',i \\nPu,', ',i \\nPu,i \\nPu,');
t('nPu and Pu coexist add Pu', ',i \\nPu,', ',i \\nPu,i \\Pu,');

// From Is(i;r)|Rcpo(i;r) soft rcpo-26 → i Pu, r Pu — FORBIDDEN soft?
t('rcpo26', ',IsCpo(i;r),Rcpo(i;r),', ',\\sim,i \\Pu,r \\Pu,');
