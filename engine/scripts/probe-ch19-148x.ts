import { just, hypFor, stepsFor, ensure } from './ch19-lab';

const hyp = hypFor(148);

for (const part of ['base', 'then'] as const) {
  const s = stepsFor(148, part);
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(148, s[i]!, s[i + 1]!, hyp)) fails.push(i);
  }
  console.log(`${part} n=${s.length} fails=${fails.join(',') || 'PASS'}`);
  for (const i of fails.slice(0, 8)) {
    console.log(`  FAIL ${i}`);
    console.log('   A', ensure(s[i]!).slice(0, 160));
    console.log('   B', ensure(s[i + 1]!).slice(0, 160));
  }
}
