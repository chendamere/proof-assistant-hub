import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');
const tests: [string, string, string][] = [
  ['bare', ',r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),', ',IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),'],
  [
    'with i0Pu',
    ',i_0 \\Pu,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
    ',i_0 \\Pu,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),',
  ],
  [
    'full',
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
    fingerprint(base[10]!),
  ],
  // park i0 Pu after Rcpo first
  [
    'park i0Pu',
    ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i_0 \\Pu,r \\Pne i,',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),i_0 \\Pu,r \\Pne i,',
  ],
];
for (const [l, a, b] of tests) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), l);

// Path: from mid with r0 Pu, IsCpo, Rcpo - park i0 Pu past Rcpo, swap, restore i0 Pu
const mid = ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,';
const p = [
  fingerprint(base[9]!),
  ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  mid,
  // park i0 Pu after Rcpo
  ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i_0 \\Pu,r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),i_0 \\Pu,r \\Pne i,',
  // restore i0 Pu before r Ps
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
];
console.log('\npath');
checkPath(63, p.map(ensure), true);
console.log('eq10', fingerprint(p[p.length - 1]!) === fingerprint(base[10]!));
