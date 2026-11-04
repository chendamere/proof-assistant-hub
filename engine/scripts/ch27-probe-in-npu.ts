import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const start = stepsFor(81, 'then', 1).map(fp)[132]!;

t('In past nPu', ',\\In \\Ps i,i \\nPu,', ',i \\nPu,\\In \\Ps i,');
t('In past nPu full', start, start.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'));
t(
  'Is past Pu bare +Pc',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,'
);
t(
  'Is past Pu +full right',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'Is past Pu +nPcr left',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is past Pu +iOn left',
  ',i \\On,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\On,r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is past Pu +Is(i;r) left',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r),r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is past Pu +nPu left',
  ',i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPu,r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
);

// After parking In past everything left of Is|Pu|Rcpo
t(
  'In past Is(i;r)',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,'
);

// Direct: move nPcr past Is|Pu|Rcpo|Pc|Is(r1) to get Is free for past Pc?
t(
  'nPcr past Is with Pu Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'nPcr past Is after drop Pu',
  ',r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,'
);

// Goal path without clearing left: use Rcpo past Pc while Pu present?
t(
  'Rcpo past Pc keep Pu',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,Rcpo(i;r_10),'
);
// That was null earlier. Drop Pu first.

// What about Is|Pu|Rcpo → drop Pu, Is past Rcpo, Rcpo ... 
// Try greedy IndependentItemReorder search from start to tgt
