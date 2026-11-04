import { stepsFor, just, ensure } from './ch19-lab';

const s = stepsFor(148, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(148, s[i]!, s[i + 1]!);
  if (!j) fails.push(i);
  else if (i < 5 || fails.length === 0) console.log(`PASS ${i}->${i + 1}`, j);
}
console.log('fails', fails.join(','));
for (const i of fails.slice(0, 5)) {
  console.log(`\nFAIL ${i}`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}
