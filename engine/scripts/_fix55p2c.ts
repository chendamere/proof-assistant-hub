import { just, fingerprint as fp } from './ch27-lab.ts';
const T = 55;

const tests: Array<[string, string, string]> = [
  ['drop nPc', ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),Rcpo(i;r),', ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),Rcpo(i;r),'],
  ['drop nPc2', ',i \\Pu,IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),', ',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),'],
  ['j past nPc', ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),', ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),'],
  ['nPc past j', ',IsCpo(i;r),IsCpo(j;r),i \\nPc r,i \\Pu,Rcpo(j;r),', ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),'],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b) ?? 'FAIL');

const base = [
  ',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\Pu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\Pu,Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\Pu,',
  ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),i \\Pu,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPc r,IsCpo(j;r),i \\Pu,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\Pu,i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\Pu,IsCpo(i;r),i \\nPc r,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\Pu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];
let f = 0;
for (let i = 0; i < base.length - 1; i++) {
  const j = just(T, base[i]!, base[i + 1]!);
  if (!j) {
    f++;
    console.log('FAIL', i, fp(base[i]!), '=>', fp(base[i + 1]!));
  } else console.log('ok', i, j);
}
console.log(f === 0 ? 'BASE OK' : 'fails=' + f);
if (f === 0) for (const s of base) console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
