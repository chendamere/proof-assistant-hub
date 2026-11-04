import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1)!;
console.log('hyp L', hyp.leftSide);
console.log('hyp R', hyp.rightSide);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// Minimal hyp application
t(
  'min hyp',
  fp(hyp.rightSide),
  fp(hyp.leftSide)
);
t(
  'min hyp with extras left',
  ',i \\nPu,' + fp(hyp.rightSide),
  ',i \\nPu,' + fp(hyp.leftSide)
);
t(
  'min hyp with Cpo mid',
  fp(
    ',\\In \\Pn i, IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r), r_1 \\Pc r_10, Cpo(r), r \\On, Rcpo(i;r_10), Rcpo(r_1;r), r_1 \\Os, &Tm(r_10),'
  ),
  fp(
    ',\\In \\Pn i, IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r), r_1 \\Pc r_10, Cpo(r), r \\On, Rcpo(i;r), Rcpo(r_1;r), r_1 \\Os, &Tm(r_10),'
  )
);

// release-next for r1 On — works before Os. Also after Cpo10?
t('release r1On before Os', ',Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,', ',Cpo(r_10),r_10 \\On,r_1 \\Os,');
t('release r1On after Rcpo', ',Rcpo(r_1;r),r_1 \\On,r_1 \\Os,', ',Rcpo(r_1;r),r_1 \\Os,');

// Soft add r1 nPu via null-comparison theorems
t('null-comp add nPu with On', ',r_1 \\On,', ',r_1 \\nPu,r_1 \\On,');
t('null-comp with Os', ',r_1 \\Os,', ',r_1 \\nPu,r_1 \\Os,');
t('null-comp with Pc', ',r_1 \\Pc r_10,', ',r_1 \\nPu,r_1 \\Pc r_10,');

// After having r1 Pu from somewhere: Pc→Ps, add r10 nPu, transfer, fold, release if needed
// Get r1 Pu: soft-3 on Is → r Pu, need Ps. Soft add r1 nPs, then?
// Try theorems of identical with nPs
t('id nPs transfer Pu', ',r_1 \\nPs r,r \\Pu,', ',r_1 \\nPs r,r_1 \\Pu,');
t('id nPs transfer nPu', ',r_1 \\nPs r,r \\nPu,', ',r_1 \\nPs r,r_1 \\nPu,');
t('id Ps transfer nPu', ',r_1 \\Ps r,r \\nPu,', ',r_1 \\Ps r,r_1 \\nPu,');

// Cpo-property adds r nPu mid. soft add r1 Ps r? no. soft add r1 nPs, Cpo-prop r nPu, transfer via nPs?
t('nPs transfer nPu', ',r_1 \\nPs r,r \\nPu,', ',r_1 \\nPs r,r_1 \\nPu,');
