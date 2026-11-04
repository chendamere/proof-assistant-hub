import { just, hypFor, checkPath, ensure, fingerprint, stepsFor, dumpFails } from './ch27-lab';

const base = stepsFor(27, 'base');
console.log('base steps');
base.forEach((s, i) => console.log(i, fingerprint(s)));

dumpFails(27, 'base');

const tests: [string, string, string][] = [
  ['rcpo-3 add?', ',IsCpo(i;r),i \\Pu,', ',IsCpo(i;r),r \\Pu,i \\Pu,'],
  ['rcpo-3 bare', ',IsCpo(i;r),', ',IsCpo(i;r),r \\Pu,'],
  ['rcpo-3 sim', ',IsCpo(i;r),', ',\\sim,r \\Pu,'],
  ['dup i Pu', ',IsCpo(i;r),r \\Pu,i \\Pu,', ',IsCpo(i;r),r \\Pu,i \\Pu,i \\Pu,'],
  ['dup bare', ',i \\Pu,', ',i \\Pu,i \\Pu,'],
  ['official 2-3', fingerprint(base[2]!), fingerprint(base[3]!)],
];
console.log('\nprobes');
for (const [label, a, b] of tests) {
  console.log((just(27, a, b) ?? 'FAIL').padEnd(42), label);
}

// Candidate mids for base 2->3
const path = [
  fingerprint(base[2]!),
  ',IsCpo(i;r),r \\Pu,i \\Pu,',
  fingerprint(base[3]!),
];
console.log('\nmids 2-3');
checkPath(27, path.map(ensure), true);

// Check all base hops with mids inserted
const full = [
  fingerprint(base[0]!),
  fingerprint(base[1]!),
  fingerprint(base[2]!),
  ',IsCpo(i;r),r \\Pu,i \\Pu,',
  fingerprint(base[3]!),
  fingerprint(base[4]!),
  fingerprint(base[5]!),
  fingerprint(base[6]!),
];
console.log('\nfull base');
checkPath(27, full.map(ensure), true);
