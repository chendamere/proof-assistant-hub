import { stepsFor, just, checkPath, ensure } from './ch19-lab';

const s = stepsFor(128, 'flat');
console.log('nsteps', s.length);
for (let i = 0; i < s.length; i++) {
  const a = s[i]!;
  const b = s[i + 1];
  const short = a.replace(/\s+/g, ' ').slice(0, 160);
  console.log(`--- step ${i} ---`);
  console.log(short);
  if (b) {
    const j = just(128, a, b);
    console.log('→', j ?? 'FAIL', 'len', ensure(a).length, '→', ensure(b).length);
  }
}
console.log('full', checkPath(128, s, null, false));
