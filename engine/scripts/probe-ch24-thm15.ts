import { just, stepsFor, fingerprint, checkPath } from './ch24-lab';

const s = stepsFor(15, 'flat');
console.log('len', s.length, 'firstFail', checkPath(15, s, true));
for (const hop of [2, 5, 10]) {
  const A = s[hop]!;
  const B = s[hop + 1]!;
  console.log('\n=== hop', hop);
  console.log('A', fingerprint(A));
  console.log('B', fingerprint(B));
}
