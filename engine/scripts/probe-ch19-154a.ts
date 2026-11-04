import { stepsFor, just, ensure, hypFor } from './ch19-lab';

const s = stepsFor(154, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(154, s[i]!, s[i + 1]!);
  if (!j) fails.push(i);
  else if (i < 20) console.log(`${i}->${i + 1} ${j}`);
}
console.log('fails', fails.join(',') || 'NONE');
for (const i of fails.slice(0, 8)) {
  console.log(`\nFAIL ${i}`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}
