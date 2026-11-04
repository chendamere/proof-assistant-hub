import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
console.log('hyp L', hyp?.leftSide);
console.log('hyp R', hyp?.rightSide);

for (const part of ['base', 'then'] as const) {
  const s = stepsFor(148, part);
  console.log(`\n=== ${part} n=${s.length} ===`);
  const fails: number[] = [];
  const passRules: string[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    const j = just(148, s[i]!, s[i + 1]!, part === 'then' ? hyp : null);
    if (!j) fails.push(i);
    else passRules.push(`${i}->${i + 1} ${j}`);
  }
  console.log('fails', fails.join(',') || 'NONE');
  console.log('pass', passRules.length);
  for (const p of passRules.slice(0, 20)) console.log(' ', p);
  for (const i of fails.slice(0, 8)) {
    console.log(`\nFAIL ${part}@${i}`);
    console.log('A', ensure(s[i]!));
    console.log('B', ensure(s[i + 1]!));
  }
  if (part === 'base') {
    console.log('\nall base steps:');
    s.forEach((x, i) => console.log(i, x));
  }
}
