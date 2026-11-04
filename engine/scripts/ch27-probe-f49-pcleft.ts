import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}
t('Pc|Is|In|Is10',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),');
t('Pc|Is|In',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),');
t('full',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
t('park iOn first',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
