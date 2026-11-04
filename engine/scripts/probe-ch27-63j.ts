import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

// Proven prefix through base[8]
const prefix = [
  fingerprint(base[0]!),
  fingerprint(base[1]!),
  fingerprint(base[2]!),
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[3]!),
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[4]!),
  fingerprint(base[5]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,',
  fingerprint(base[6]!),
  fingerprint(base[7]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  fingerprint(base[8]!),
  fingerprint(base[9]!),
];
console.log('prefix');
checkPath(63, prefix.map(ensure), true);

// 9->10: mirror 2->3 reverse
// Want: i Ps, i0 Pu, r Ps, IsCpo, r0 Pu, Rcpo, Pne
// Have: IsCpo, i Ps, r Ps, r0 Pu, i0 Pu, Rcpo, Pne
console.log('\n9->10 probes');
const a9 = fingerprint(base[9]!);
const tests: [string, string][] = [
  // move IsCpo past Rcpo
  [a9, ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,'],
  // first bubble IsCpo right past iPs,rPs,r0Pu,i0Pu to before Rcpo
  [a9, ',i \\Ps i_0,IsCpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,'],
  [
    ',i \\Ps i_0,IsCpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ],
  [
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ],
  [
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  ],
  [
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ],
  [
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ],
  [
    ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ],
  // drop Rcpo while i0 Pu adj - but r0 Pu between?
  [
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),r \\Pne i,',
  ],
];
for (const [a, b] of tests) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), fingerprint(b).slice(0, 70));
