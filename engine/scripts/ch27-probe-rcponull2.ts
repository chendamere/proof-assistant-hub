import { just, hypFor, stepsFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(81, 1);
function t(n: string, L: string, R: string, thm = 81) {
  const h = thm === 81 ? hyp : null;
  console.log(n, just(thm, L, R, h) ?? 'null');
}

// Exact 63 hop
t(
  '63 drop',
  ',i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Ps r_0,',
  ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),r \\Ps r_0,',
  63
);
t(
  '63 drop minimal',
  ',i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i_0 \\Pu,IsCpo(i_0;r_0),',
  63
);
t(
  '81 same shape i nPu Rcpo(i) IsCpo(i)',
  ',i \\nPu,Rcpo(i;r),IsCpo(i;r),',
  ',i \\nPu,IsCpo(i;r),'
);
t(
  '81 with Pu not nPu',
  ',i \\Pu,Rcpo(i;r),IsCpo(i;r),',
  ',i \\Pu,IsCpo(i;r),'
);
t(
  '81 i On instead',
  ',i \\On,Rcpo(i;r),IsCpo(i;r),',
  ',i \\On,IsCpo(i;r),'
);
t(
  '81 IsCpo Rcpo contiguous drop (rcpo-52?)',
  ',IsCpo(i;r),Rcpo(i;r),',
  ',IsCpo(i;r),'
);
t(
  '81 IsCpo Rcpo with other Rcpo',
  ',IsCpo(i;r),Rcpo(i;r),Rcpo(r_1;r),',
  ',IsCpo(i;r),Rcpo(r_1;r),'
);
t(
  '81 IsCpo Rcpo iOn other Rcpo (55-style)',
  ',IsCpo(i;r),Rcpo(i;r),i \\On,Rcpo(r_1;r),',
  ',IsCpo(i;r),i \\On,Rcpo(r_1;r),'
);

// Reverse rcpo-3: add r10 Pu
t(
  'rev rcpo-3',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'rev rcpo-3 order IsCpo r10Pu Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,'
);

// Fail 49: retest Is(i) past Cpo in exact L after parking Pc past Is(i)
t(
  'exact L Is(i)|Cpo',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),IsCpo(i;r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'after Pc past Is(i)',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Drop Rcpo(i) in full thenp1 context when arranged
t(
  'full drop Rcpo(i): nPu next to Rcpo IsCpo after',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),i \\nPu,Rcpo(i;r),IsCpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),i \\nPu,IsCpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
