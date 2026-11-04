import { stepsFor, just, fingerprint } from './ch24-lab';
import fs from 'fs';

for (const thm of [25, 27, 28]) {
  const steps = stepsFor(thm, '');
  console.log(`\n==== thm ${thm} n=${steps.length} ====`);
  let fails = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const j = just(thm, steps[i]!, steps[i + 1]!);
    if (!j) {
      fails++;
      console.log(` FAIL ${i}->${i + 1}`);
      console.log('  L', fingerprint(steps[i]!));
      console.log('  R', fingerprint(steps[i + 1]!));
    }
  }
  console.log(fails === 0 ? 'OK' : `fails=${fails}`);
}

// also check induction for these if any
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, unknown>;
};
for (const k of Object.keys(data.proofs)) {
  if (k.includes('Delete_Node') && /::(25|27|28)::/.test(k)) console.log('IND', k);
}
