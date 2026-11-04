import { checkPath, stepsFor, just } from './ch19-lab';

for (const thm of [5, 7]) {
  const steps = stepsFor(thm, 'flat');
  console.log(`\n=== thm ${thm} (${steps.length} steps) ===`);
  const fail = checkPath(thm, steps);
  console.log(fail < 0 ? 'ALL PASS' : `FAIL at ${fail}`);
}
