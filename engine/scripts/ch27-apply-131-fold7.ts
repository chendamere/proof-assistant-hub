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

const steps = [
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
  P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,Rcpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\nPs r,r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'IsCpo(r_1;r),r_1 \\On,Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'r_1 \\On,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On' + S,
  P + 'r_1 \\On,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S,
];
for (let i = 0; i < steps.length; i++) {
  if (!go('s' + (i + 1), steps[i]!)) break;
}

// r1On|Is|Cpo|rOn|Rcpo|Cpo10
go('rev12 On past Is', P + 'IsCpo(r_1;r),r_1 \\On,Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('On past Cpo|rOn', P + 'IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('add r1 nPu', P + 'IsCpo(r_1;r),r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('fold', P + 'IsCpo(r_1;r),r_1 \\nPu,Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('drop nPu', P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r_10),r_10 \\On' + S);
go('Rcpo past Cpo10', P + 'IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r)' + S);

console.log('len', path.length);
console.log('atR', fp(path[path.length - 1]!) === R);
fs.writeFileSync('engine/scripts/ch27-81-then1-f131-partial.json', JSON.stringify({ path, R }, null, 2));
