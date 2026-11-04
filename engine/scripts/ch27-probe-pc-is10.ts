import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const pre = ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),';
const post = ',Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,';
t('bare', pre, ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,');
t('+Cpo', pre + 'Cpo(r),r \\On,', ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,');
t('+full post', pre + post, ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,' + post);
t('without Is(r1)|nPu|nPc at end',
  pre + ',Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
t('without Rcpos',
  pre + ',Cpo(r),r \\On,i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
t('park Rcpos to end first then Pc past Is10',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,Rcpo(i;r),Rcpo(r_1;r),',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,Rcpo(i;r),Rcpo(r_1;r),');

// Soft null both Rcpos via 63 pattern with Pus - get i Pu and r1 Pu
t('soft-3 r Pu at Is(i)|Rcpo(i)',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),r \\Pu,Rcpo(i;r),');
