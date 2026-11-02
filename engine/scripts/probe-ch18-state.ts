import { stepsFor } from './ch18-lab';
import { fills as r1 } from './ch18-fills-r1';
import { fills as r2 } from './ch18-fills';

for (const thm of [8, 9, 52, 53, 54, 57]) {
  try {
    const then = stepsFor(thm, 'then', 0);
    const nProofs = (() => {
      try {
        stepsFor(thm, 'then', 1);
        return 2;
      } catch {
        return 1;
      }
    })();
    console.log(
      `#${thm} then0=${then.length} proofs~${nProofs} r1fills=${r1.filter((f) => f.thm === thm).length} r2fills=${r2.filter((f) => f.thm === thm).length}`
    );
  } catch (e) {
    console.log(`#${thm} ERR`, (e as Error).message);
  }
}
console.log('r1 total', r1.length, 'r2 total', r2.length);
// sample thm8 step 6-7 to see if r1 already present
const t8 = stepsFor(8, 'then', 0);
console.log('thm8 len', t8.length);
for (const k of [5, 6, 7, 8, 9, 10, 11]) {
  if (t8[k]) console.log(k, t8[k]!.slice(0, 100));
}
