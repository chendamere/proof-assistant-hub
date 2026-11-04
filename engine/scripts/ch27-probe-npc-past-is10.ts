import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

t('Is|nPc|Is10',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,');
t('with In left',
  ',\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,');
t('with nPu|In',
  ',i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,');
t('full prefix',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,');
t('Is10 past nPc',
  ',IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,');

// 49: park nPc to end from cur-like
t('nPc to end from 49-like',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
t('nPc past Is to between Is and In — then?',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,',
  ',IsCpo(i;r),r_10 \\nPc r,\\In \\Pn i,');
t('then after nPc between: still need park. Soft drop nPc with Is(i;r10) at end area?',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),');
