import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(159, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  if (fingerprint(A) === fingerprint(B)) continue;
  if (matchesDerivedBbTransition(A, B)) continue;
  const j = just(159, A, B);
  if (!j) {
    fails.push(i);
    console.log(`\nFAIL ${i}`);
    console.log('L', fingerprint(A));
    console.log('R', fingerprint(B));
  }
}
console.log('FAILS', fails.join(',') || 'NONE');
