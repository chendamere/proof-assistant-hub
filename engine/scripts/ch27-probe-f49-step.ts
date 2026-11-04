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
  const ok = t(n, s, next);
  if (ok) {
    s = fp(next);
    path.push(s);
  }
  return ok;
}

go(
  '1 Is past Cpo|rOn',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '2 Is past iOn',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '3 Is past In',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Now Is(i) is in place. Move Is(r1)|Pc
go(
  '4 Pc past nPc',
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '5 Is(r1) past nPc',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Bubble Pc right
go(
  '6 Pc past Cpo',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '7 Pc past rOn',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\Pc r_10,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '8 Pc past iOn',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '9 Pc past In',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '10 Pc past Is(i)',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '11 Pc past Is(i10)',
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Now bubble Is(r1) right similarly
go(
  '12 Is(r1) past Cpo',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '12b Is(r1) past Cpo|rOn leap',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(r_1;r),i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '12c Is(r1) leap to before Pc',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

console.log('at R?', fp(s) === R);
console.log('path len', path.length);
if (fp(s) !== R) {
  console.log('cur', s);
  console.log('R  ', R);
}
