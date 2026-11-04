import { just, stepsFor, fingerprint } from './ch24-lab.ts';

for (const thm of [24, 25, 27, 28, 29, 32, 35]) {
  const steps = stepsFor(thm, 'flat');
  const fails: number[] = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (!just(thm, steps[i]!, steps[i + 1]!)) fails.push(i);
  }
  console.log(`thm ${thm}: steps=${steps.length} fails=${fails.length}`, fails.join(','));
  for (const i of fails) {
    console.log(' ', i, fingerprint(steps[i]!));
    console.log('  =>', fingerprint(steps[i + 1]!));
  }
}
