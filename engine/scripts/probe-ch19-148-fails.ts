import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(148, 'flat');
console.log('n', s.length);
const idxs = [16, 17, 18, 121, 198, 199];
for (const i of idxs) {
  if (i >= s.length - 1) {
    console.log('skip', i, 'oob');
    continue;
  }
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  const der = matchesDerivedBbTransition(A, B);
  const j = der ? 'der' : just(148, A, B);
  console.log(`\n=== ${i} ${j ?? 'FAIL'} ===`);
  console.log('L', fingerprint(A));
  console.log('R', fingerprint(B));
}
