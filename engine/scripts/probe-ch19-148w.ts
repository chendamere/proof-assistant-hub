import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(148, s[i]!, s[i + 1]!, hyp);
  if (!j) fails.push(i);
  else if (i >= 26 && i <= 45) console.log(`${i}->${i + 1} ${j}`);
}
console.log('fails', fails.join(',') || 'NONE');
for (const i of fails) {
  console.log(`\nFAIL ${i}`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}
