import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
import * as fs from 'fs';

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
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,',
];
for (let i = 0; i < S.length; i++) {
  if (!go('s' + (i + 1), S[i]!)) break;
}

// From: Is|In|Pc|Is10|iOn|Cpo|rOn|Rcpos|...
// Park Cpo further (already iOn past... wait we're at after s19 = Cpo|rOn past iOn from f49g)
// Check current - last S item is iOn between Is10 and Cpo

go('Pc left past In',
  ',IsCpo(i;r),r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('In past Pc',
  ',IsCpo(i;r),r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

// Soft drop both Rcpos to unblock? 63 with soft-3
go('soft-3 r Pu near Is(i)|...|Rcpo(i)',
  ',IsCpo(i;r),\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,r \\Pu,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

fs.writeFileSync(
  'engine/scripts/ch27-81-then1-f49-partial.json',
  JSON.stringify({ path, R, n: path.length }, null, 2)
);
console.log('saved', path.length, 'cur', path[path.length - 1]);
console.log('R', R);
