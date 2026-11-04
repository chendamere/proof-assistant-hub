import { just, ensure, fingerprint, stepsFor, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'flat');
console.log('n', s.length, 'hyp', hyp);
const idxs = [16, 17, 18, 121, 198, 199];
for (const i of idxs) {
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  const der = matchesDerivedBbTransition(A, B);
  const jh = der ? 'der' : just(148, A, B, hyp);
  const jn = der ? 'der' : just(148, A, B, null);
  console.log(`${i}: hyp=${jh ?? 'FAIL'} nohyp=${jn ?? 'FAIL'}`);
  if (!jh) {
    console.log(' L', fingerprint(A).slice(0, 160));
    console.log(' R', fingerprint(B).slice(0, 160));
  }
}
