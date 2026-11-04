import { just, stepsFor } from './ch19-lab';

for (const thm of [128, 140, 25, 138]) {
  const s = stepsFor(thm, 'flat');
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(thm, s[i]!, s[i + 1]!)) fails.push(i);
  }
  console.log(
    fails.length
      ? `FAIL ${thm} n=${s.length} ${fails.slice(0, 12).join(',')}`
      : `PASS ${thm} n=${s.length}`
  );
}
