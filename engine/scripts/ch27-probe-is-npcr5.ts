import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
function swap(a: string) {
  return a.replace(
    'r_10 \\nPc r,IsCpo(i;r_10),',
    'IsCpo(i;r_10),r_10 \\nPc r,'
  );
}
const cases: [string, string][] = [
  ['bare nPcr|Is|Pc|Rcpo', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'],
  ['+Is(r1) before Rcpo', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'],
  ['+iOn before Is(r1)', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),'],
  ['+Cpo after Rcpo', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),'],
  ['Pc|Rcpo|Is(r1) order', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),'],
  ['Pc|iOn|Rcpo', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,Rcpo(i;r_10),'],
  ['Is|Pc|nPcr|Rcpo already?', ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,Rcpo(i;r_10),'],
  ['full tail', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'],
  ['no iOn full tail', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'],
  ['iOn after Rcpo', ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),i \\On,Cpo(r_10),'],
];
for (const [n, a] of cases) t(n, a, swap(a));

// Is past Pc variants toward target
t(
  'Is past Pc: Is|Pc|Is(r1)|Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past Pc: Is|Pc|Is(r1)|Rcpo +Cpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),'
);
t(
  'Is past Pc: Is|Pc|nPcr|Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),'
);
t(
  'Is past Pc: Is|Pc|nPcr|Is(r1)|Rcpo',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),r_10 \\nPc r,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'Is past Pc: Is|Pc|Rcpo only',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
);
t(
  'Is past Pc: Is|Pc|Rcpo|Is(r1)',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),'
);

// After Is past Pc: Pc|Is|Is(r1)|Rcpo → Pc|Is(r1)|Is|Rcpo
t(
  'Is past Is(r1): Pc|Is|Is(r1)|Rcpo',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),'
);
