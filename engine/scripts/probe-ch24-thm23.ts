import { just, stepsFor, fingerprint, checkPath, ensure } from './ch24-lab';
import { matchesIndependentItemReorder } from '../src/inferenceRules/caseFocus';

const s = stepsFor(23, 'flat');
console.log('len', s.length, 'firstFail', checkPath(23, s, false));
for (let i = 0; i < s.length - 1; i++) {
  const j = just(23, s[i]!, s[i + 1]!);
  if (!j) {
    console.log(`\nFAIL ${i}`);
    console.log('A', fingerprint(s[i]!));
    console.log('B', fingerprint(s[i + 1]!));
    console.log('indep', matchesIndependentItemReorder(ensure(s[i]!), ensure(s[i + 1]!)));
  }
}
