import { just, stepsFor, ensure } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat');
console.log('n', s.length);
for (let i = 0; i < s.length - 1; i++) {
  const j = just(154, s[i]!, s[i + 1]!);
  if (!j) {
    console.log('FAIL', i);
    console.log(' L', ensure(s[i]!));
    console.log(' R', ensure(s[i + 1]!));
    console.log(' der', matchesDerivedBbTransition(ensure(s[i]!), ensure(s[i + 1]!)));
  }
}
