import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return !!j;
}

const L = fp(stepsFor(81, 'then', 1)[131]!);
const R = fp(stepsFor(81, 'then', 1)[132]!);

// From L: move iOn next to In, nsiin
t('1 iOn left past Is', L,
  ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
t('2 iOn left past nPu',
  ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
t('3 nsiin',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');

const S3 =
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),';

// Park Cpo|rOn|Rcpo(r1)|Cpo10|r10On|r1On past Os Tm — keep hyp spine clean
t('4 park block past Os Tm',
  S3,
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,');

t('4b park only Cpo|rOn past Os Tm',
  S3,
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,');

t('4c park Cpo|rOn past Rcpo(r1) first (54)',
  S3,
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');

t('4d then Cpo|rOn|Cpo10|r10On|r1On past Os Tm',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,');

// Hyp after clean spine: In Pn|iOn|nPu|Is(i)|nPc|Is(i10)|r10Pu|Rcpo(i10)|Pc|Is(r1)|Rcpo(r1)|Os|Tm
t('5 hyp',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,');

// Also try hyp with r10 Pu still - hyp pattern doesn't include r10 Pu or nPc
t('5b hyp without extras between',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
