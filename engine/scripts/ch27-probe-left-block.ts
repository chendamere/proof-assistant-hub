import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
const right =
  'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
function swap(left: string) {
  const a = left + right;
  const b = left + right.replace(
    'r_10 \\nPc r,IsCpo(i;r_10),',
    'IsCpo(i;r_10),r_10 \\nPc r,'
  );
  return [a, b] as const;
}
const lefts: [string, string][] = [
  ['empty', ''],
  ['In', ',\\In \\Ps i,'],
  ['nPu', ',i \\nPu,'],
  ['Is(i;r)', ',IsCpo(i;r),'],
  ['In+nPu', ',\\In \\Ps i,i \\nPu,'],
  ['In+Is', ',\\In \\Ps i,IsCpo(i;r),'],
  ['nPu+Is', ',i \\nPu,IsCpo(i;r),'],
  ['all three', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),'],
  ['iOn only', ',i \\On,'],
  ['all+iOn', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,'],
];
for (const [n, L] of lefts) {
  const [a, b] = swap(L === '' ? ',' : L);
  t('Is past nPcr | ' + n, a, b);
}

// Is past Pc with lefts, nPcr already right of Is: Is|nPcr|Pc → need Is|Pc with nPcr not left
// For Is past Pc from Is|Pc|Is(r1)|Rcpo with lefts:
const rightPc =
  'IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
function swapPc(left: string) {
  const a = left + rightPc;
  const b =
    left +
    rightPc.replace(
      'IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
      'r_1 \\Pc r_10,IsCpo(i;r_10),IsCpo(r_1;r),Rcpo(i;r_10),'
    );
  return [a, b] as const;
}
console.log('\n--- Is past Pc ---');
for (const [n, L] of lefts) {
  const [a, b] = swapPc(L === '' ? ',' : L);
  t('Is past Pc | ' + n, a, b);
}

// Can we park Is(i;r) past nPcr|Is to the right?
console.log('\n--- park Is(i;r) ---');
t(
  'Is(i;r) past nPcr bare',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),'
);
t(
  'Is(i;r) past Is(i;r10)',
  ',r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,'
);
t(
  'nPu past Is(i;r10) with Pc Is(r1) Rcpo',
  ',i \\nPu,IsCpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(i;r_10),'
);
t(
  'In past nPcr?',
  ',\\In \\Ps i,r_10 \\nPc r,',
  ',r_10 \\nPc r,\\In \\Ps i,'
);
t(
  'In past Is?',
  ',\\In \\Ps i,IsCpo(i;r_10),',
  ',IsCpo(i;r_10),\\In \\Ps i,'
);
