import { just, stepsFor, fingerprint, checkPath } from './ch24-lab';

for (const t of [24, 25, 35]) {
  const s = stepsFor(t, 'flat');
  console.log(`\n#### thm ${t} fail=${checkPath(t, s, false)} len=${s.length}`);
  for (let i = 0; i < s.length - 1; i++) {
    const j = just(t, s[i]!, s[i + 1]!);
    if (!j) {
      console.log('FAIL', i);
      console.log(' A', fingerprint(s[i]!));
      console.log(' B', fingerprint(s[i + 1]!));
    }
  }
}

// thm24 mid like 22
const s24 = stepsFor(24, 'flat');
if (s24.length > 3) {
  const A = s24[2]!;
  const B = s24[3]!;
  const mids = [
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},',
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),m \\Ps j,},',
  ];
  console.log('\n24 mids from', fingerprint(A));
  for (const M of mids) {
    console.log(just(24, A, M), just(24, M, B), fingerprint(M));
  }
}
