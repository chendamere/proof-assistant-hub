import { stepsFor, just, checkPath, fingerprint } from './ch19-lab';

const s = stepsFor(141, 'flat');
console.log('141 n=', s.length);
const fail = checkPath(141, s, null, true);
console.log(fail < 0 ? 'PASS' : 'FAIL@' + fail);

// Spot-check protected theorems still extract & pass first/last hops
for (const thm of [5, 7, 14, 17, 128, 138, 139, 140, 149, 151]) {
  try {
    const t = stepsFor(thm, 'flat');
    let bad = -1;
    for (let i = 0; i < t.length - 1; i++) {
      if (!just(thm, t[i]!, t[i + 1]!)) {
        bad = i;
        break;
      }
    }
    console.log(`thm${thm} n=${t.length} ${bad < 0 ? 'PASS' : 'FAIL@' + bad}`);
  } catch (e) {
    console.log(`thm${thm} ERROR`, (e as Error).message);
  }
}
