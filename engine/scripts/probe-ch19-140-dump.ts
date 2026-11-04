import { stepsFor, just } from './ch19-lab';

const s = stepsFor(140, 'flat');
console.log('n', s.length);
for (const i of [15, 16, 17, 19, 20, 21, 22, 23]) {
  console.log('---', i, just(s[i]!));
  console.log(s[i]!);
}
