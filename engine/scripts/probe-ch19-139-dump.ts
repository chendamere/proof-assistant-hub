import { just, stepsFor } from './ch19-lab';

const s = stepsFor(139, 'flat');
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  if (!just(139, s[i]!, s[i + 1]!)) fails.push(i);
}
console.log('n', s.length, 'fails', fails);
console.log('L17', s[17]);
console.log('R18', s[18]);
// also dump nearby for anchoring
for (const i of [15, 16, 17, 18, 19]) {
  console.log(i, s[i]);
}
