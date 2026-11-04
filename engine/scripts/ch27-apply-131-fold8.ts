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

// 1 park Cpo past Rcpo
if (!go('1 54', P + 'IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S)) process.exit(0);
// 2 undup get r1 Pu, r Pu
if (!go('2 undup26', P + 'IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S)) process.exit(0);
// 3 r1Pu past Rcpo (left)
if (!go('3 r1Pu left of Rcpo', P + 'IsCpo(r_1;r),r_1 \\Pu,Rcpo(r_1;r),r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S)) process.exit(0);
// 4 drop Rcpo via thm-Rcpo-null
if (!go('4 drop Rcpo', P + 'IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' + S)) process.exit(0);
// 5 move r1On next to rOn
if (!go('5 r1On to rOn', P + 'IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S)) process.exit(0);

// 6 bubble r1Pu left toward Pc — past Is?
if (!go('6 r1Pu left of Is', P + 'r_1 \\Pu,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' + S)) {
  // try r Pu parked first
  go('6alt park rPu right', P + 'IsCpo(r_1;r),r_1 \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,r \\Pu' + S) || process.exit(0);
}

// Try get Pus next to Pc
const cur = path[path.length - 1]!;
console.log('cur', cur);

// Direct: put r1Pu right after r10Pu before Pc
const withPuAtPc =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
  S;
go('7 r1Pu next to r10Pu', withPuAtPc);

const ps =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,r_1 \\Pu,Rcpo(i;r_10),r_1 \\Ps r_10,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
  S;
go('8 Pc→Ps', ps);

// Need both Pus adjacent to Pc without Rcpo between - try different arrangement
const puPc =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
  S;
go('7b r1Pu r10Pu Pc', puPc);
go(
  '8b Pc→Ps',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
    S
);

console.log('len', path.length);
console.log('last', path[path.length - 1]);
fs.writeFileSync('engine/scripts/ch27-81-then1-f131-partial.json', JSON.stringify({ path, R }, null, 2));
