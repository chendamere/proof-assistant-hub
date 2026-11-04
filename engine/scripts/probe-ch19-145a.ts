import { stepsFor, just, ensure } from './ch19-lab';

const s = stepsFor(145, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  if (!just(145, s[i]!, s[i + 1]!)) fails.push(i);
}
console.log('fails', fails.join(','));
for (const i of fails.slice(0, 6)) {
  console.log(`\n=== FAIL ${i}->${i + 1} ===`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}
