import { just, hypFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}
t('Pc|Is10', ',r_1 \\Pc r_10,IsCpo(i;r_10),', ',IsCpo(i;r_10),r_1 \\Pc r_10,');
t('Pc|Is10|iOn', ',r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,', ',IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,');
t('Pc|Is10|Cpo', ',r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),', ',IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),');
t('In|Pc|Is10|iOn', ',\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,', ',\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,');
t('Is|In|Pc|Is10|iOn', ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,', ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,i \\On,');
t('park iOn past Cpo first from cur',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
t('then Pc past Is10',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
// After iOn past Cpo: still Cpo after Is10. Park Cpo further then Pc.
t('iOn past Cpo|rOn|Rcpos',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
t('Cpo past Rcpos leaving Pc|Is10|Rcpo?',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),Cpo(r),r \\On,i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
t('Pc|Is10|Rcpo',
  ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),',
  ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r),');
