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

const P =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,';
const S = ',r_1 \\Os,&Tm(r_10),';

go('1 soft nPs at Is(r1)',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S);
go('2 rcpo-54 park Cpo past Rcpo',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S);
go('3 r1On past Cpo10|r10On',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('4 Cpo|rOn past r1On',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('5 rcpo-33: On past Rcpo → On left of Rcpo',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('6 bring Cpo|rOn between On and Rcpo for fold structure',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('7 Cpo-prop add r nPu',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\nPu,r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('8 soft drop nPs',
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);

console.log('len', path.length);
console.log('at R?', fp(path[path.length-1]!)===R);
