import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

const L = fp(stepsFor(81, 'then', 1)[131]!);
const R = fp(stepsFor(81, 'then', 1)[132]!);

// Step 1: bubble i On next to In Ps for nsiin
t(
  '1a iOn past nothing — already Is|iOn. Move In past i nPu|Is to meet iOn? or iOn left',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),'
);
t(
  '1b nsiin contiguous In|iOn',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),'
);
t(
  '1c nsiin In|iOn keep order In first',
  ',\\In \\Ps i,i \\On,',
  ',\\In \\Pn i,i \\On,'
);

// From L: In|i nPu|Is|i On — need In|i On contiguous
t(
  '1d iOn left past Is',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,',
  ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,'
);
t(
  '1e iOn left past nPu',
  ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),'
);
t(
  '1f nsiin',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'.replace(
    ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),i \\On,',
    ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),'
  ),
  'skip'
);

// Fix: after 1e we have In|iOn|i nPu|Is|r10 nPc|... — but L also had iOn after Is originally. 
// After moving iOn left, no duplicate. Good.
t(
  '1f nsiin full',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);
t(
  '1f2 nsiin keep In left',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',\\In \\Pn i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);

// Hyp needs many items present - check hyp left/right again
// hyp L: In Pn, Is(i;r), Is(i;r10), Is(r1), r1 Pc, Rcpo(i;r), Rcpo(r1), Os, Tm
// hyp R: same with Rcpo(i;r10)
// So hyp swaps Rcpo(i;r) ↔ Rcpo(i;r10) when all those present.

t(
  '2 hyp Rcpo(i;r10)→Rcpo(i;r) — need Is(r1)|Pc|Rcpo(r1)|Os|Tm and In Pn',
  ',\\In \\Pn i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),',
  ',\\In \\Pn i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),'
);

// Park extras and arrange i nPu|Cpo|rOn|iOn|Rcpo(i) for fold
// After hyp: have Rcpo(i;r). Need to move Cpo|rOn next to i nPu and iOn next to rOn, Rcpo(i) after.
t(
  '3 fold i nPu|Cpo|rOn|iOn|Rcpo(i)',
  ',\\In \\Pn i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(i;r),',
  ',\\In \\Pn i,i \\nPu,Rcpo(i;r),IsCpo(i;r),'
);

// After fold: lost iOn, still have r1On. Need restore iOn, drop r1On, restore In Ps, hyp back Rcpo(i;r10).
t(
  '4 restore iOn soft?',
  ',\\In \\Pn i,i \\nPu,Rcpo(i;r),IsCpo(i;r),',
  ',\\In \\Pn i,i \\nPu,i \\On,Rcpo(i;r),IsCpo(i;r),'
);
t(
  '4b soft Is → i On?',
  ',IsCpo(i;r),',
  ',IsCpo(i;r),i \\On,'
);
t(
  '4c drop r1On somehow',
  ',r_1 \\On,r_1 \\Os,',
  ',r_1 \\Os,'
);
