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

const S = ',r_1 \\Os,&Tm(r_10),';

// Park Is(i;r) past iOn, nPc, Is10, r10Pu, Rcpo(i) — leave it near Pc or after
const seq: [string, string][] = [
  [
    '0a Is(i) past iOn',
    ',\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '0b Is(i) past nPc',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r),IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '0c Is(i) past Is10',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '0d Is(i) past r10Pu',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,IsCpo(i;r),Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '0e Is(i) past Rcpo(i)',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),IsCpo(i;r),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  [
    '0f Is(i) past Pc',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(i;r),IsCpo(r_1;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
  // Now only Is(i) immediately left of Is(r1) — still a problem? Park past Is(r1) cluster end
  [
    '0g Is(i) past Is(r1)',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' +
      S,
  ],
];

for (const [n, s] of seq) {
  if (!go(n, s)) break;
}

// From wherever we are, try 54+undup+52 path with Is(i) parked
const cur = path[path.length - 1]!;
console.log('parked at', cur);

// Continue fold prep if 0g succeeded
if (path.length >= 8) {
  const H =
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),';
  const mid = 'IsCpo(i;r),Cpo(r),r \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,r_1 \\On' + S;
  // Actually after 0g: Is(r1)|Is(i)|Cpo|rOn|Rcpo(r1)|...
  go(
    '1 54',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r),Rcpo(r_1;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
      S
  );
  go(
    '1b better 54 with Is(i) past Rcpo too',
    ',\\In \\Ps i,i \\nPu,i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Rcpo(r_1;r),IsCpo(i;r),Cpo(r),r \\On,Cpo(r_10),r_10 \\On,r_1 \\On' +
      S
  );
}

console.log('len', path.length);
console.log('last', path[path.length - 1]);
fs.writeFileSync('engine/scripts/ch27-81-then1-f131-partial.json', JSON.stringify({ path, R }, null, 2));
