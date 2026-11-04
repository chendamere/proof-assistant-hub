import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';

const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[131]!);
const R = fp(stepsFor(81, 'then', 1)[132]!);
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
go('6 nPc past Is10',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\nPc r,r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('7 nPc past r10Pu',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('8 nPc past Rcpo(i)',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');
go('9 park r10Pu after Tm (mega or step)',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),r_10 \\Pu,');
go('9b r10Pu past Rcpo(i) first',
  ',i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Rcpo(i;r_10),r_10 \\Pu,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On,r_1 \\Os,&Tm(r_10),');

console.log('len', path.length);
console.log('cur', path[path.length - 1]);
