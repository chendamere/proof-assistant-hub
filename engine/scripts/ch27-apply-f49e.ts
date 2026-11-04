import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';

const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);
const path = [L];
function go(n: string, next: string) {
  const j = just(81, path[path.length - 1]!, fp(next), hyp);
  console.log(n, j ?? 'FAIL');
  if (!j) return false;
  path.push(fp(next));
  return true;
}

// Rebuild to state after s16 + iOn past rOn from f49d
const S = [
  ',i \\nPu,r_1 \\Pc r_10,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r_1 \\Pc r_10,r \\On,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,r_1 \\Pc r_10,i \\On,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,i \\On,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),i \\On,r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
  ',r_10 \\nPc r,IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,',
];
for (let i = 0; i < S.length; i++) {
  if (!go('s' + (i + 1), S[i]!)) break;
}

// Park nPc to end
go('nPc→end',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

// Pc past Is10
go('Pc past Is10',
  ',IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

// Now Is|In|Is10 — In past Is!
go('In past Is',
  ',\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_1 \\Pc r_10,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

console.log('len', path.length);
console.log('cur', path[path.length - 1]);
console.log('R  ', R);
console.log('ok?', checkPath(81, path, false, hyp));
