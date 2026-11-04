import { just, hypFor, stepsFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const after2 =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

// Park Cpo|rOn right past Is to after In or further
t('Cpo past Is', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,r \\On,IsCpo(i;r),Cpo(r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
t('Cpo|rOn past Is', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
t('rOn past Is', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),IsCpo(i;r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// After Cpo|rOn past Is: Is has nPc left. Try Is past In
t('after park: Is past In',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('after park: Is|Cpo|rOn|In → Cpo|rOn|In|Is',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Soft-4 with only nPc left of Is
t('nPc|Is|In → nPc|In|Is',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,',
  ',r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');
t('Pc|nPc|Is|In',
  ',r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,',
  ',r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');
t('Is(r1)|Pc|nPc|Is|In',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,\\In \\Pn i,IsCpo(i;r),');

// Drop Rcpo(i) via 63: need i Pu. Isolate Is(i) at end, try add i Pu again with ONLY Is at end
t('Is at end add i Pu - only Tm after? after moving past Tm',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(i;r),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(i;r),i \\Pu,');

// Soft add i Pu via soft matching Is as R with i — mid after parking all right of Is empty
t('Is|Rcpo contiguous add i Pu via soft-3? wrong',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\Pu,Rcpo(i;r),');
t('Is|Rcpo soft-3 r Pu',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),r \\Pu,Rcpo(i;r),');

// USE r Pu to drop Rcpo(r1) after park — earlier bare rPu|Rcpo(r1) worked via R-i-null!
t('park Is(r1) past Rcpo(r1), soft-3 rPu, drop',
  ',r \\Pu,Rcpo(r_1;r),',
  ',r \\Pu,');
t('with Is after',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',r \\Pu,IsCpo(r_1;r),');
t('with Is before Pu',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',IsCpo(r_1;r),r \\Pu,');
