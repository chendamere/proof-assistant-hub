import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');
const tests: [string, string, string][] = [
  ['bare', ',i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),', ',IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),'],
  ['with iPs', ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),', ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),'],
  ['with rPs', ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),', ',r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),'],
  [
    'with both Ps',
    ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),',
  ],
  [
    'iPs after pair',
    ',i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,',
    ',IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),i \\Ps i_0,',
  ],
  [
    'park iPs after Rcpo then swap',
    ',i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,',
    ',IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,',
  ],
];
for (const [l, a, b] of tests) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), l);

// Path: park i Ps past Rcpo, swap, restore
console.log('\n23 via park iPs');
const p = [
  fingerprint(base[2]!),
  // bubble i0 Pu past r Ps
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  // bubble i Ps past r Ps, i0 Pu, IsCpo, Rcpo
  ',r \\Ps r_0,i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,i \\Ps i_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,',
  // now swap
  ',r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),i \\Ps i_0,',
  // restore i Ps to front-ish
  ',r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,i \\Ps i_0,Rcpo(i_0;r_0),',
  ',r \\Ps r_0,IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),',
  ',IsCpo(i_0;r_0),r \\Ps r_0,i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),',
  fingerprint(base[3]!),
];
checkPath(63, p.map(ensure), true);

// 56 already works with contig - good
console.log('\n56 ok earlier');

// 78 reverse of 56
console.log('\n78 reverse contig');
const p78 = [
  fingerprint(base[7]!), // IsCpo, i Ps i0, r Ps r0, r Pu, i Pu, r Pne i
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  // reverse identical-80: i Pu -> i0 Pu when i Ps i0
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  fingerprint(base[8]!),
];
checkPath(63, p78.map(ensure), true);
console.log(
  'rev identical-80',
  just(63, ',i \\Ps i_0,i \\Pu,', ',i \\Ps i_0,i_0 \\Pu,') ?? 'FAIL'
);
