import { stepsFor, just, ensure } from './ch19-lab';

const s = stepsFor(148, 'flat');
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  if (!just(148, s[i]!, s[i + 1]!)) fails.push(i);
}
console.log('n', s.length, 'fails', fails.join(','));
for (const i of fails.slice(0, 6)) {
  console.log(`\n=== ${i}->${i + 1} ===`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}
