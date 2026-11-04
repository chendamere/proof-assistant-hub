import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return !!j;
}

const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);
let s = L;
const path = [s];
function go(n: string, next: string) {
  if (t(n, s, next)) {
    s = fp(next);
    path.push(s);
    return true;
  }
  return false;
}

// Park Is(r1) at absolute end
go(
  '1 Is(r1) to abs end',
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);

// Bubble Pc to near end too (before Is(r1) or after)
go(
  '2 Pc past nPc',
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);
go(
  '3 Pc past Is(i)|Cpo|rOn|iOn|In|Is10|Rcpo|Rcpo|Os|Tm',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),r_1 \\Pc r_10,IsCpo(r_1;r),'
);
go(
  '3b Pc past Is(i)',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);
go(
  '3c Pc past Cpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r_1 \\Pc r_10,r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);

// With Is(r1) parked at end: Is(i) past Cpo cluster freely?
go(
  '4 Is(i) past Cpo|rOn|iOn|In',
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);

// From L directly with Is(r1) still there - try after moving Is(r1) to end first then Is(i)
console.log('--- from after Is(r1) at end, before Pc moves ---');
const parked =
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),';
t(
  'P Is(i) past Cpo|rOn|iOn|In with Is(r1) at end',
  parked,
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);
t(
  'P2 Is(i) past Cpo|rOn',
  parked,
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);
t(
  'P3 Pc past nPc with Is(r1) at end',
  parked,
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),'
);

// 131: park Cpo BEFORE soft-3
t(
  '131 park Cpo first',
  fp(stepsFor(81, 'then', 1)[131]!),
  fp(stepsFor(81, 'then', 1)[131]!).replace(
    'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r)',
    'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On'
  )
);
t(
  '131 then soft-3',
  fp(stepsFor(81, 'then', 1)[131]!).replace(
    'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r)',
    'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On'
  ),
  fp(stepsFor(81, 'then', 1)[131]!).replace(
    'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r)',
    'IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On'
  )
);
t(
  '131 drop Rcpo with Is|rPu|Rcpo',
  ',IsCpo(r_1;r),r \\Pu,Rcpo(r_1;r),Cpo(r),r \\On,',
  ',IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,'
);
t(
  '131 drop at formula start after move',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),Cpo(r),',
  ',r \\Pu,IsCpo(r_1;r),Cpo(r),'
);
t(
  '131 drop rPu|Rcpo only at start',
  ',r \\Pu,Rcpo(r_1;r),IsCpo(r_1;r),',
  ',r \\Pu,IsCpo(r_1;r),'
);
t(
  '131 drop rPu|Rcpo at start bare+Is',
  ',r \\Pu,Rcpo(r_1;r),',
  ',r \\Pu,'
);
