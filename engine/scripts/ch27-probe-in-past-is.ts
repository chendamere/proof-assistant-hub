import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const base = ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,';
t('minimal', base, ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');
t('+iOn', base + 'i \\On,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,');
t('+iOn+Pc', base + 'i \\On,r_1 \\Pc r_10,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,');
t('+iOn+Pc+Is10', base + 'i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),');
t('+Cpo', base + 'i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,');
t('+Rcpos', base + 'i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),', ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),');
t('full', 
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,');
t('full without Is(r1)|nPu at end',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
t('without Rcpos',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,');
