import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';

const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[131]!);
const path = [L];
function go(n: string, next: string) {
  const j = just(81, path[path.length - 1]!, fp(next), hyp);
  console.log(n, j ?? 'FAIL');
  if (!j) return false;
  path.push(fp(next));
  return true;
}

go('1 iOn past Is',
  ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('2 iOn past nPu',
  ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('3 nsiin',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('4 rcpo-54',
  ',i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('5 nPu before In',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
// Move r10 Pu past Rcpo first so nPc can pass Is10
go('6 r10Pu past Rcpo(i) — drop via Rcpo-null? need i Pu. soft-3 add r10 already have. Park r10Pu after Tm mega',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('6b r10Pu to after Tm',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),r_10 \\Pu,');
go('7 nPc past Is10',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),r_10 \\Pu,');
go('8 nPc to after Tm',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),r_10 \\Pu,r_10 \\nPc r,');
go('9 Cpo block to after Tm',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),r_10 \\Pu,r_10 \\nPc r,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,');
go('10 hyp',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r_10),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),r_10 \\Pu,r_10 \\nPc r,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,',
  );

console.log('len', path.length);
console.log('cur', path[path.length - 1]);
