import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
import * as fs from 'fs';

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

go('1', P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S);
go('2', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S);
go('3', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_1 \\On,r_10 \\On' + S);
go('4', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('5', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('6', P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('7', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('8', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S);
// Is|nPs|Rcpo|Cpo|rOn|r1On|Cpo10|r10On
go('9 drop nPs', P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('10 rev54', P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('11 add nPs', P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('12 rcpo-33', P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('13 drop nPs', P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('14 Cpo-prop r nPu', P + 'IsCpo(r_1;r),Cpo(r),r \\nPu,r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('15 soft add r1 nPu', P + 'IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('16 fold', P + 'IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('17 drop nPu', P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('18 Rcpo past Cpo10', P + 'IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r)' + S);

console.log('len', path.length);
console.log('atR', fp(path[path.length-1]!)===R);
console.log('fail', checkPath(81, path.concat(R===path[path.length-1]!?[]:[R]), false, hyp));
fs.writeFileSync('engine/scripts/ch27-81-then1-f131-partial.json', JSON.stringify({ path, R }, null, 2));
