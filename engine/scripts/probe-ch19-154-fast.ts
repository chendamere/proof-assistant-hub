/** Fast 154 check: derived first, then just only on failures. */
import { just, stepsFor, ensure, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  if (fingerprint(A) === fingerprint(B)) continue;
  if (matchesDerivedBbTransition(A, B)) continue;
  const j = just(154, A, B);
  if (!j) {
    fails.push(i);
    console.log('FAIL', i);
    console.log(' L', fingerprint(A));
    console.log(' R', fingerprint(B));
  } else if (i < 40) {
    // quiet
  }
}
console.log('fails', fails.join(',') || 'NONE');
