/**
 * Hand-built then path for thm55 proof0 — no duplicate IsCpo.
 */
import { just, hypFor, fingerprint, ensure, Hyp } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

function check(path: string[]) {
  let fails = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(THM, path[i]!, path[i + 1]!, hyp);
    if (!j) {
      fails++;
      console.log(`FAIL ${i}->${i + 1}`);
      console.log(' L', fp(path[i]!));
      console.log(' R', fp(path[i + 1]!));
    } else console.log(`ok ${i}->${i + 1}: ${j}`);
  }
  console.log(fails === 0 ? 'OK' : `fails=${fails}`);
  return fails;
}

// Attempt hand path
const path = [
  // start (then premise)
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // reorder toward unfold
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  // unfold
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // block: move unfold Cpo,rOn past iOn
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past stmt Cpo,rOn
  ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past i nPu
  ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past i On  → ready for hyp group
  ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // move InPs next to iOn: InPs past Cpo,rOn
  ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // InPs past i nPu
  ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // nsiin
  ',Cpo(r),r \\On,i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // optional: put i nPu first for later fold
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // hyp
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // reverse nsiin
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // move IsCpo left past iOn
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // move InPs,IsCpo to front for fold contiguity
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Ps i,Rcpo(i;r),Cpo(r),r \\On,',
  // hmm InPs between iOn and Rcpo still — need InPs out
];

console.log('=== partial check ===');
check(path);

// Probe individual suspicious hops
const probes: Array<[string, string, string]> = [
  [
    'block Cpo past iOn',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'IsCpo past Cpo block',
    ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'IsCpo past nPu',
    ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'IsCpo past iOn',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'InPs past Cpo block',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'InPs past nPu',
    ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'nsiin',
    ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'nPu left',
    ',Cpo(r),r \\On,i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'hyp',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'rev nsiin',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'fold ready',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),Cpo(r),r \\On,',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'fold',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'final',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
];

console.log('\n=== probes ===');
for (const [lab, a, b] of probes) {
  console.log(lab, '=>', just(THM, a, b, hyp) ?? 'FAIL');
}
