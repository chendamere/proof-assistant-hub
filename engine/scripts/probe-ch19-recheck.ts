import { checkPath, stepsFor } from './ch19-lab';

for (const t of [5, 7, 14, 17, 149, 25, 151]) {
  try {
    const s = stepsFor(t, 'flat');
    const f = checkPath(t, s, null, false);
    console.log(`thm ${t}: ${s.length} steps, ${f < 0 ? 'PASS' : 'FAIL@' + f}`);
    if (f >= 0) {
      console.log('  L', s[f]);
      console.log('  R', s[f + 1]);
      checkPath(t, s.slice(Math.max(0, f - 0), f + 2), null, true);
    }
  } catch (e) {
    console.log(`thm ${t}: ERROR`, e);
  }
}
