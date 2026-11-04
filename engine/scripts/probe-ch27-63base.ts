import { just, checkPath, ensure, fingerprint, stepsFor, dumpFails } from './ch27-lab';

const base = stepsFor(63, 'base');
base.forEach((s, i) => console.log(i, fingerprint(s)));
dumpFails(63, 'base');

console.log('\n2->3');
const p23 = [
  fingerprint(base[2]!),
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  fingerprint(base[3]!),
];
checkPath(63, p23.map(ensure), true);

console.log('\n3->4');
console.log(
  'drop Rcpo',
  just(63, fingerprint(base[3]!), ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,') ?? 'FAIL'
);
console.log(
  'add r0 Pu',
  just(
    63,
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,i_0 \\Pu,'
  ) ?? 'FAIL'
);
console.log('direct', just(63, fingerprint(base[3]!), fingerprint(base[4]!)) ?? 'FAIL');

console.log('\n5->6');
console.log('L', fingerprint(base[5]!));
console.log('R', fingerprint(base[6]!));
const tests56: [string, string][] = [
  [fingerprint(base[5]!), ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i_0 \\Pu,'],
  [',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i_0 \\Pu,', fingerprint(base[6]!)],
  [fingerprint(base[5]!), ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i \\Pu,'],
  [',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i \\Pu,', fingerprint(base[6]!)],
];
for (const [a, b] of tests56) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), fingerprint(b));

console.log('\n7->8 L/R');
console.log('L', fingerprint(base[7]!));
console.log('R', fingerprint(base[8]!));
const tests78: [string, string][] = [
  [fingerprint(base[7]!), ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i \\Pu,r \\Pne i,'],
  [',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i \\Pu,r \\Pne i,', fingerprint(base[8]!)],
  [fingerprint(base[7]!), ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i_0 \\Pu,r \\Pne i,'],
  [',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i_0 \\Pu,r \\Pne i,', fingerprint(base[8]!)],
];
for (const [a, b] of tests78) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), fingerprint(b));

console.log('\n9->10');
const p910 = [
  fingerprint(base[9]!),
  ',i \\Ps i_0,IsCpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[10]!),
];
checkPath(63, p910.map(ensure), true);

console.log('\n10->11');
console.log('L', fingerprint(base[10]!));
console.log('R', fingerprint(base[11]!));
const tests1011: [string, string][] = [
  [fingerprint(base[10]!), ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,'],
  [
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
    fingerprint(base[11]!),
  ],
  [fingerprint(base[10]!), ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,'],
  [
    ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
    fingerprint(base[11]!),
  ],
];
for (const [a, b] of tests1011) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), fingerprint(b));
