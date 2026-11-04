import { just, hypFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}
// After drop Rcpo: does Pc after block Is↔nPcr?
t(
  'iOn nPcr Is Pc',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
);
t(
  'no iOn: nPcr Is Pc',
  ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
);
t(
  'park iOn left of Is(i;r): Is(i;r)|iOn|nPcr|Is|Pc',
  ',IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',IsCpo(i;r),i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
);
t(
  'iOn past Is(i;r) so nPu|iOn|Is(i;r)|nPcr|Is|Pc',
  ',i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
  ',i \\nPu,i \\On,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,'
);
// Move Pc right past Is(r1) first: nPcr|Is|Is(r1)|Pc
t(
  'nPcr Is Is(r1) — Is past nPcr +iOn',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(r_1;r),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,IsCpo(r_1;r),'
);
t(
  'nPcr Is Cpo — Is past nPcr +iOn',
  ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),Cpo(r_10),',
  ',i \\On,IsCpo(i;r_10),r_10 \\nPc r,Cpo(r_10),'
);
// How to get i Ps r10 hard
t(
  'Ps from somewhere',
  ',i \\nPc r_10,',
  ',i \\Ps r_10,'
);
t(
  'Pc to Ps',
  ',i \\Pc r_10,',
  ',i \\Ps r_10,'
);
t(
  'nPc to Ps',
  ',i \\nPc r_10,',
  ',i \\nPs r_10,'
);
// From hyp?
import { stepsFor, fingerprint as fp, ensure } from './ch27-lab';
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
console.log(
  'hyp has Ps?',
  hyp.filter((h) => /Ps|Pu|Pc/.test(h)).slice(0, 20)
);
// Alternative: drop nPcr via null-comparison if undup exists
t('drop nPcr alone?', ',r_10 \\nPc r,', ',');
t(
  'undup nPcr',
  ',r_10 \\nPc r,r_10 \\nPc r,',
  ',r_10 \\nPc r,'
);
// connectivity null
t(
  'nPcr null with On?',
  ',r_10 \\nPc r,r_10 \\On,',
  ',r_10 \\On,'
);
t(
  'nPcr null with i On?',
  ',r_10 \\nPc r,i \\On,',
  ',i \\On,'
);
