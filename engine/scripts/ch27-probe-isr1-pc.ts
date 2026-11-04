import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const L = ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),';
const R = ',IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,';
t('bare', L, R);
t('+Rcpo', L + 'Rcpo(i;r_10),', R + 'Rcpo(i;r_10),');
t('+nPcr', ',r_10 \\nPc r' + L + 'Rcpo(i;r_10),', ',r_10 \\nPc r' + R + 'Rcpo(i;r_10),');
t('+iOn', ',i \\On,r_10 \\nPc r' + L + 'Rcpo(i;r_10),', ',i \\On,r_10 \\nPc r' + R + 'Rcpo(i;r_10),');
t(
  '+Is(i;r)',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r' + L + 'Rcpo(i;r_10),',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r' + R + 'Rcpo(i;r_10),'
);
t(
  '+nPu',
  ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r' + L + 'Rcpo(i;r_10),',
  ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r' + R + 'Rcpo(i;r_10),'
);
t(
  'full',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r' + L + 'Rcpo(i;r_10),Cpo(r_10),',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r' + R + 'Rcpo(i;r_10),Cpo(r_10),'
);
// Try path with Is past Rcpo first so Rcpo|Is|Pc|Is(r1), then Is(r1) past Pc
t(
  'Rcpo|Is|Pc|Is(r1) → Rcpo|Is|Is(r1)|Pc',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),',
  ',Rcpo(i;r_10),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,'
);
t(
  'full Rcpo|Is|Pc|Is(r1)',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),',
  ',\\In \\Psi,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,Rcpo(i;r_10),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Cpo(r_10),'
);
// Move Is(r1) right past Rcpo and Cpo first from Is|Pc|Is(r1)|Rcpo|Cpo
t(
  'Is(r1) past Rcpo already; past Cpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),Cpo(r_10),'
);
// From Is|Pc|Rcpo|Is(r1) — before Is(r1) past Rcpo — Is(r1) is after Rcpo
// Maybe move Cpo left between Pc and Is(r1)?
t(
  'Cpo past Is(r1) left from Is|Pc|Is(r1)|Rcpo|Cpo — Cpo not adj',
  ',IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),',
  ',IsCpo(r_1;r),Cpo(r_10),Rcpo(i;r_10),'
);
// Use TeX rewrite: change 133 to reachable Is|Pc|Is(r1)|Rcpo|Cpo|On and rewrite subsequent
console.log('\n--- reachable alt ---');
t(
  'skip Is past Pc: stay at Is|Pc|Is(r1)|Rcpo',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(i;r_10),'
);
