import { just, hypFor, stepsFor, fingerprint as fp } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, fp(a), fp(b), hyp) ?? 'null');
}

const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);

const after1 =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
const after2 =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

t('Is past iOn|In from after1', after1,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('Is past In from after2', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// From L: mega Is past Cpo|rOn|iOn|In
t('mega from L', L,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// In past Is (swap)
t('In past Is from after2', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

t('In left past Is', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// Soft null Rcpo(i) to help? First get i Pu by soft-3 on Is(i) → r Pu wrong index
// soft Is(i;r) → r Pu. Rcpo(i;r) needs i Pu.

// Park Is(i) past Rcpo(i), then?
t('Is(i) past Is10|Rcpo(i) from after2', after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),IsCpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');

// 63: park Is past Rcpo, drop Rcpo with Pu. soft-3 add r Pu at Is(r1)|...|Rcpo(r1)
t('soft-3 r Pu then park Is(r1) past Rcpo(r1) then drop?', 
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),');
t('drop with r Pu after park',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',r \\Pu,IsCpo(r_1;r),');

// Try In past Is(i) using nsiin-related or In swap rules
t('In|Is swap',
  ',IsCpo(i;r),\\In \\Pn i,',
  ',\\In \\Pn i,IsCpo(i;r),');
t('Is|In swap',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),');
