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

const head = ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),';
const S = ',r_1 \\Os,&Tm(r_10),';

// Start from L
const steps: [string, string][] = [
  [
    '1 54',
    head +
      'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '2 undup',
    head +
      'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '3 52 null',
    head +
      'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '4 r1On to fold',
    head +
      'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r_1 \\Pu,r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
      S,
  ],
  [
    '5 r1Pu left of sim',
    head +
      'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,r_1 \\Pu,\\sim,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
      S,
  ],
  [
    '6 r1Pu past Pc',
    head +
      'r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pu,r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
      S,
  ],
  [
    '7 r1Pu past Rcpo(i)',
    head +
      'r_10 \\Pu,r_1 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,\\sim,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
      S,
  ],
  // Park Rcpo(i) past Pc so Pus sit next to Pc
  [
    '8 Rcpo(i) past Pc',
    head +
      'r_10 \\Pu,r_1 \\Pu,r_1 \\Pc r_10,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
      S,
  ],
  [
    '9 Pc→Ps',
    head +
      'r_10 \\Pu,r_1 \\Pu,r_1 \\Ps r_10,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),r \\Pu,Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On' +
      S,
  ],
];

for (const [n, s] of steps) {
  if (!go(n, s)) break;
}

// Continue if at Ps: park rPu, add r10 nPu, transfer
if (path.length === steps.length + 1) {
  go(
    '10 park rPu right of Cpo10',
    head +
      'r_10 \\Pu,r_1 \\Pu,r_1 \\Ps r_10,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,r \\Pu' +
      S
  );
  go(
    '11 add r10 nPu',
    head +
      'r_10 \\Pu,r_1 \\Pu,r_1 \\Ps r_10,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,Cpo(r_10),r_10 \\nPu,r_10 \\On,r \\Pu' +
      S
  );
  // Need Ps next to r10 nPu for transfer - move Ps right or nPu left
  go(
    '12 Ps next to Cpo10/nPu?',
    head +
      'r_10 \\Pu,r_1 \\Pu,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,r_1 \\Ps r_10,Cpo(r_10),r_10 \\nPu,r_10 \\On,r \\Pu' +
      S
  );
  go(
    '13 transfer nPu to r1',
    head +
      'r_10 \\Pu,r_1 \\Pu,Rcpo(i;r_10),\\sim,IsCpo(r_1;r),Cpo(r),r \\On,r_1 \\On,r_1 \\Ps r_10,Cpo(r_10),r_1 \\nPu,r_10 \\On,r \\Pu' +
      S
  );
}

console.log('len', path.length);
console.log('last', path[path.length - 1]);
fs.writeFileSync('engine/scripts/ch27-81-then1-f131-partial.json', JSON.stringify({ path, R }, null, 2));
