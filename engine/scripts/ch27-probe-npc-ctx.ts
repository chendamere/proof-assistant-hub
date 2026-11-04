import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

t('bare nPc|Is', ',r_10 \\nPc r,IsCpo(i;r),', ',IsCpo(i;r),r_10 \\nPc r,');
t('nPu|nPc|Is', ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),', ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,');
t('nPc|Is|In', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,', ',IsCpo(i;r),r_10 \\nPc r,\\In \\Pn i,');
t('nPu|nPc|Is|In', ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,', ',i \\nPu,IsCpo(i;r),r_10 \\nPc r,\\In \\Pn i,');
t('nPc|Is|In|iOn', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,', ',IsCpo(i;r),r_10 \\nPc r,\\In \\Pn i,i \\On,');

// In past nPc the other direction from cur: nPc|Is|In → nPc|In|Is was null with Cpo. Without Cpo?
t('nPc|Is|In → nPc|In|Is', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');

// Soft-4 Is past In needs: no nPc left AND no? 
// Try: first In past Is via moving In left — needs empty left of In = Is. soft-4 reverse.
t('In left past Is bare', ',IsCpo(i;r),\\In \\Pn i,', ',\\In \\Pn i,IsCpo(i;r),');
t('In left past Is with nPc left', ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');
t('In left past Is with nPu|nPc left', ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,', ',i \\nPu,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,');
