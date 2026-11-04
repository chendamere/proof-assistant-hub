import { just, stepsFor, fingerprint, checkPath } from './ch24-lab';

const s = stepsFor(35, 'flat');
console.log('len', s.length, 'fail', checkPath(35, s, true));
for (let i = 0; i < s.length - 1; i++) {
  const j = just(35, s[i]!, s[i + 1]!);
  if (!j) {
    console.log('FAIL', i);
    console.log('A', fingerprint(s[i]!));
    console.log('B', fingerprint(s[i + 1]!));
  }
}
