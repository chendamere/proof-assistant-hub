import { stepsFor, just, hypFor, fingerprint as fp } from './ch27-lab';

const s = stepsFor(34, 'then');
const hyp = hypFor(34);
console.log('n', s.length);
for (let i = 0; i < s.length - 1; i++) {
  const j = just(34, s[i]!, s[i + 1]!, hyp);
  console.log(`${i}->${i + 1}: ${j}`);
}
console.log('\n--- looking for On past Rcpo ---');
for (let i = 0; i < s.length; i++) {
  if (s[i]!.includes('\\On') && s[i]!.includes('Rcpo')) {
    console.log(i, fp(s[i]!));
  }
}
