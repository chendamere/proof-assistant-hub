import { just, hypFor, fingerprint as fp, stepsFor } from './ch27-lab';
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

const prefix = [
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_1 \\On,r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On' + S,
];
for (let i = 0; i < prefix.length; i++) {
  if (!go('p' + (i + 1), prefix[i]!)) break;
}

// Is|nPs|Cpo|rOn|Rcpo|r1On|Cpo10
go('Cpo past Rcpo', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('Cpo past Rcpo|r1On', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S);
go('rOn past Rcpo', P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r \\On,Cpo(r),r_1 \\On,Cpo(r_10),r_10 \\On' + S);

// Alt from step11: drop nPs, use rcpo-33 after restructure differently
go('drop nPs keep fold attempt', P + 'IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On' + S);
go('add nPs between Cpo and Rcpo? soft at Is', P + 'IsCpo(r_1;r),r_1 \\nPs r,Cpo(r),r \\On,Rcpo(r_1;r),r_1 \\On,Cpo(r_10),r_10 \\On' + S);

console.log('len', path.length);
fs.writeFileSync('engine/scripts/ch27-81-then1-f131-partial.json', JSON.stringify({ path, R }, null, 2));
