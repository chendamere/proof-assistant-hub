import { stepsFor, just, fingerprint, ensure } from './ch19-lab';
const s = stepsFor(141, 'flat');
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(141, s[i]!, s[i + 1]!);
  if (!j) fails.push(i);
  else if (fails.length === 0 || i < 5 || i > 18) console.log(`${i}->${i + 1}: ${j}`);
}
console.log('n=', s.length, 'FAIL hops:', fails.join(','));
if (fails.length) {
  const i = fails[0]!;
  console.log('first FAIL', i);
  console.log('A', fingerprint(s[i]!));
  console.log('B', fingerprint(s[i + 1]!));
}
