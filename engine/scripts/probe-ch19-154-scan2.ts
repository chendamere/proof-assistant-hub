import { just, stepsFor, ensure, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const A = ensure(s[i]!);
  const B = ensure(s[i + 1]!);
  process.stdout.write(`h${i} `);
  if (fingerprint(A) === fingerprint(B)) {
    console.log('id');
    continue;
  }
  if (matchesDerivedBbTransition(A, B)) {
    console.log('der');
    continue;
  }
  const t0 = Date.now();
  const j = just(154, A, B);
  console.log(`${j ?? 'FAIL'} ${Date.now() - t0}ms`);
  if (!j) {
    fails.push(i);
    console.log(' L', fingerprint(A));
    console.log(' R', fingerprint(B));
  }
}
console.log('FAILS', fails.join(',') || 'NONE');
