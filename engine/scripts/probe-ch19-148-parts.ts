import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
console.log('hyp L', hyp?.leftSide);
console.log('hyp R', hyp?.rightSide);

for (const part of ['base', 'then'] as const) {
  const s = stepsFor(148, part);
  const h = part === 'then' ? hyp : null;
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(148, s[i]!, s[i + 1]!, h)) fails.push(i);
  }
  console.log(
    fails.length ? `FAIL ${part} n=${s.length}` : `PASS ${part} n=${s.length}`,
    fails.length ? fails.join(',') : ''
  );
  for (const i of fails.slice(0, 4)) {
    console.log(`  ${i}->${i + 1}`);
    console.log('  A', ensure(s[i]!));
    console.log('  B', ensure(s[i + 1]!));
  }
}
