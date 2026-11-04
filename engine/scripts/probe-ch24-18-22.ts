import { just, stepsFor, fingerprint, checkPath, ensure } from './ch24-lab';
import { matchesIndependentItemReorder } from '../src/inferenceRules/caseFocus';

for (const t of [18, 19, 20, 21, 22]) {
  const s = stepsFor(t, 'flat');
  console.log(`\n#### thm ${t} len=${s.length} firstFail=${checkPath(t, s, false)}`);
  for (let i = 0; i < s.length - 1; i++) {
    const j = just(t, s[i]!, s[i + 1]!);
    if (!j) {
      console.log(`FAIL ${i}`);
      console.log(' A', fingerprint(s[i]!));
      console.log(' B', fingerprint(s[i + 1]!));
      console.log(' indep', matchesIndependentItemReorder(ensure(s[i]!), ensure(s[i + 1]!)));
    }
  }
}
