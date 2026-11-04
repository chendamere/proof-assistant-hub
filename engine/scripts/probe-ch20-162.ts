import { just, ensure, fingerprint, stepsFor } from './ch20-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(162, 'flat');
console.log('n', s.length);
for (const i of [5, 6, 13]) {
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  console.log(`\n=== ${i} der=${matchesDerivedBbTransition(A, B)} just=${just(162, A, B) ?? 'FAIL'} ===`);
  console.log('L', fingerprint(A));
  console.log('R', fingerprint(B));
}
