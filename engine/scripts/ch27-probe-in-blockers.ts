import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

t('nPc|Is|In', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');
t('+Pc', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),r_1 \\Pc r_10,');
t('+Is10', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),');
t('+Cpo far', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),Cpo(r),');

// Need In|Is with nothing right of In except maybe Is10?
t('Is|In|Is10', ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),', ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),');
t('nPc|Is|In|Is10', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),');
