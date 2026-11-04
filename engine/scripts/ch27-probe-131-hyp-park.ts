import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

// Clean hyp spine: iOn|nPu|In|Is(i)|Is(i10)|Pc|Is(r1)|Rcpo(i10)|Rcpo(r1)|Os|Tm
// Wait - hyp order: In|Is(i)|Is(i10)|Is(r1)|Pc|Rcpo(i)|Rcpo(r1)|Os|Tm
// So Pc before Rcpo, Is(r1) before Pc.

t('hyp with nPu|iOn before In only',
  ',i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('hyp with extras AFTER Tm',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),i \\nPu,r_10 \\nPc r,r_10 \\Pu,Cpo(r),',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),i \\nPu,r_10 \\nPc r,r_10 \\Pu,Cpo(r),');

t('hyp with extras BEFORE In',
  ',i \\nPu,r_10 \\nPc r,r_10 \\Pu,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,r_10 \\nPc r,r_10 \\Pu,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// From S3 after nsiin+54: park nPu before In, park nPc|r10Pu|Cpo* after Tm
const S3 =
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),';

t('park nPu before In',
  S3,
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');

t('park nPc after Is(i) past to after Tm — mega',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),r_10 \\nPc r,');

t('nPc past Is(i)',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,');
