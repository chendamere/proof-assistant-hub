import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
// Without Rcpo after
t(
  'iOn + Is past nPcr no Rcpo',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'nPu + Is past nPcr no Rcpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\nPc r,'
);
t(
  'Is(i;r) + Is past nPcr no Rcpo',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,'
);
// Drop Rcpo first with i Pu, then Is past nPcr
t(
  'after null: iOn nPcr Is',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
);
// Get i Pu: from i nPu via?
t('nPu to Pu?', ',i \\nPu,', ',i \\Pu,');
t('Pu to nPu?', ',i \\Pu,', ',i \\nPu,');
// r10 Pu transfer with Ps
t(
  'add i Ps r10?',
  ',IsCpo(i;r_10),r_10 \\Pu,',
  ',IsCpo(i;r_10),i \\Ps r_10,r_10 \\Pu,'
);
t(
  'transfer Pu via Ps',
  ',i \\Ps r_10,r_10 \\Pu,',
  ',i \\Ps r_10,i \\Pu,'
);
t(
  'transfer Pu keep both',
  ',i \\Ps r_10,r_10 \\Pu,',
  ',i \\Ps r_10,i \\Pu,r_10 \\Pu,'
);
// unfold Is to i nPc r10, r10 Pu?
t(
  'unfold Is10',
  ',IsCpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,'
);
t(
  'unfold Is10 with Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),'
);
// rcpo-39 style?
t(
  'rcpo-39 contig',
  ',IsCpo(i;r_10),i \\nPc r_10,i \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPc r_10,i \\Pu,Rcpo(i;r_10),r_10 \\On,'
);
// Can we move Pc left past Is|Rcpo by moving the RIGHT items?
// From: nPcr|Is|Rcpo|Pc|Is(r1)|Cpo|On|Rcpo(r1)
// Want: nPcr|Pc|Is(r1)|Is|Rcpo|Cpo|On|Rcpo(r1)
// Equivalent: move block Is|Rcpo right past Pc and Is(r1)

// Try: first Is(r1) left past Pc? already Pc|Is(r1)
// Move Cpo left? not needed yet

// DROP Rcpo, reorder Is with Pc somehow without rcpo-4?
// IndependentItemReorder for Is and Pc without Rcpo?
t(
  'Is past Pc totally bare',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),'
);
t(
  'Pc past Is via other rule with Cpo?',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r_10),'
);

// KEY: Is|Pc|nPcr|Rcpo works for Is past Pc.
// To get nPcr between: from Is|nPcr|Pc|Rcpo do nPcr past Pc.
// To get Is|nPcr|Pc|Rcpo from nPcr|Is|Pc|Rcpo need Is past nPcr.
// Without Rcpo adjacent: after temporarily moving Rcpo away?

t(
  'Is past nPcr with Rcpo NOT adjacent (Pc between)',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
t(
  'same + iOn',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
);

// What if Rcpo is far right past Is(r1)?
t(
  'Is past nPcr Rcpo after Is(r1)',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past nPcr NO rcpo at all + iOn',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
);
