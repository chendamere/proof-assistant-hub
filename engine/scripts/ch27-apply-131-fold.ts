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

go('1 rcpo-54', P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S);
go('2 soft nPs', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S);
go('3 r1On past Cpo10', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_1 \\On,r_10 \\On' + S);
go('4 r1On past Cpo10|r10On', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('5 Cpo|rOn past r1On', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('6 rcpo-33 On left of Rcpo', P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);

// Now: Is|nPs|r1On|Rcpo|Cpo|rOn|Cpo10|r10On
go('7 Cpo left past Rcpo', P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('8 Cpo|rOn left past r1On', P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('7b reverse-54 with nPs|On: Is|nPs|r1On|Rcpo|Cpo → Is|nPs|r1On|Cpo|Rcpo? ',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);

// soft drop nPs, add nPu via other means
go('9 soft drop nPs from step6 state',
  P + 'IsCpo(r_1;r),r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('10 Cpo-prop r nPu at step8-like',
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\nPu,r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);

console.log('len', path.length);
fs.writeFileSync(
  'engine/scripts/ch27-81-then1-f131-partial.json',
  JSON.stringify({ path, R }, null, 2)
);
