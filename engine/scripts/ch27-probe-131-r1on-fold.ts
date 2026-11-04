import { just, hypFor, stepsFor, fingerprint as fp, checkPath } from './ch27-lab';
const hyp = hypFor(81, 1);
function t(n: string, a: string, b: string) {
  const j = just(81, fp(a), fp(b), hyp);
  console.log(n, j ?? 'null');
  return !!j;
}

const L = fp(stepsFor(81, 'then', 1)[131]!);
const R = fp(stepsFor(81, 'then', 1)[132]!);
const path = [L];
function go(n: string, next: string) {
  if (t(n, path[path.length - 1]!, next)) {
    path.push(fp(next));
    return true;
  }
  return false;
}

const P =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const S = ',r_1 \\Os,&Tm(r_10),';

// L mid: Is(r1)|Cpo|rOn|Rcpo(r1)|Cpo10|r10On|r1On
go(
  '1 rcpo-54 park Cpo past Rcpo',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S
);
go(
  '2 r1On past Cpo10|r10On',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S
);
go(
  '3 Cpo|rOn past r1On (park right)',
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S
);
go(
  '4 r1On past Rcpo',
  P + 'IsCpo(r_1;r),r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S
);
go(
  '5 Cpo|rOn left past r1On to restore fold order Is|Cpo|rOn|r1On|Rcpo',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);

// Now need r1 nPu before Cpo for fold
go(
  '6 soft mid nPs',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);
go(
  '6b soft-3 r Pu',
  P + 'IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);
go(
  '6c Cpo-prop r nPu',
  P + 'IsCpo(r_1;r),Cpo(r),r \\nPu,r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);
go(
  '6d soft nPs + soft-3 + try get Ps/Pu',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,r \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S
);

console.log('path', path.length);
console.log('cur mid', path[path.length - 1]!.slice(80, 200));
