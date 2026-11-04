import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return !!j;
}

const R = fp(stepsFor(81, 'then', 1)[50]!);
const after12 =
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),';

t('nPu past nPc', after12,
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('nPu past nPc|Is|In', after12,
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\nPu,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('nPu to abs end', after12,
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,');
t('nPu past Is', after12,
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

// After nPu past nPc: nPc|nPu|Is|In — then In past Is?
t('after nPu past nPc: In past Is',
  ',r_10 \\nPc r,i \\nPu,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',r_10 \\nPc r,i \\nPu,\\In \\Pn i,IsCpo(i;r),i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');

// nPu past nPc|Is so nPc|Is|nPu|In — then In past nPu?
t('nPu between Is and In: In past Is with nPu between? no');

// Use rcpo-10: Is|nPu|Cpo ↔ Is|Cpo|nPu — park nPu next to Cpo at end area
t('need Cpo next to Is for rcpo-10. Move Cpo back next to Is',
  after12,
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('then rcpo-10 nPu past to after Cpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),');
t('rcpo-10 Is|nPu|Cpo',
  ',IsCpo(i;r),i \\nPu,Cpo(r),',
  ',IsCpo(i;r),Cpo(r),i \\nPu,');
t('with nPc left: nPc|Is|nPu|Cpo → nPc|Is|Cpo|nPu',
  ',r_10 \\nPc r,IsCpo(i;r),i \\nPu,Cpo(r),',
  ',r_10 \\nPc r,IsCpo(i;r),Cpo(r),i \\nPu,');

// 131 hyp: park nPu left of In, park nPc and r10Pu right of Tm
t('131 park nPu left of In (before In)',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),'); // wrong
t('nPu left past In to before In',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
t('then hyp',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),');
