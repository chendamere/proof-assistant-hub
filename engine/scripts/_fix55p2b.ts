import { just, fingerprint as fp, hypFor } from './ch27-lab.ts';
const T = 55;
const tests: Array<[string, string, string]> = [
  ['a', ',IsCpo(i;r),i \\Pu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(i;r),Rcpo(j;r),'],
  ['b', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(i;r),Rcpo(j;r),', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),'],
  ['c', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),', ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),'],
  ['d', ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),', ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),'],
  ['e', ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),Rcpo(i;r),', ',i \\Pu,IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),'],
  ['f', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),', ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),'],
  ['g', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),', ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),'],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b) ?? 'FAIL');

const base = [
  ',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\Pu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,Rcpo(j;r),i \\Pu,',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,Rcpo(j;r),i \\Pu,Rcpo(i;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\Pu,IsCpo(j;r),i \\nPc r,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\Pu,i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\Pu,IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\Pu,IsCpo(i;r),IsCpo(j;r),i \\nPc r,Rcpo(j;r),Rcpo(i;r),',
  ',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];
console.log('\nBASE path:');
let f = 0;
for (let i = 0; i < base.length - 1; i++) {
  const j = just(T, base[i]!, base[i + 1]!);
  if (!j) {
    f++;
    console.log('FAIL', i, fp(base[i]!), '=>', fp(base[i + 1]!));
  } else console.log('ok', i, j);
}
console.log(f === 0 ? 'BASE OK' : 'fails=' + f);
