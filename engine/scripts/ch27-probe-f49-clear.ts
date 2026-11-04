import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return j;
}

const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);
const path: string[] = [L];
let s = L;
function go(n: string, next: string) {
  const j = t(n, s, next);
  if (j) {
    s = fp(next);
    path.push(s);
  }
  return !!j;
}

go(
  '1 Is(i) past Cpo|rOn',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '2 In left past iOn',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '3 Is past In',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
go(
  '4 iOn past Is(i) to after? R has iOn before In. Need iOn before In.',
  // current after 3: Cpo|rOn|In|Is|iOn|Is10
  // R: Cpo|rOn|iOn|In|Is|Is10
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// Alt after 2: Is|In|iOn — leap Is past In|iOn together to before Is10
// Reset path try alt from after2
console.log('--- alt from after2 ---');
const after2 =
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
t(
  'A Is past In|iOn',
  after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'B iOn left past In from after2',
  after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'C from after2: Is|In swap only',
  after2,
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);

// After getting In|Is|iOn|Is10, move iOn left past In using nnijn reverse
t(
  'D iOn left past Is then past In',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
t(
  'E iOn left past In',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,\\In \\Pn i,i \\On,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),',
  ',i \\nPu,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),'
);
