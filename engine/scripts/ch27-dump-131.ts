import { fingerprint as fp, stepsFor, dumpFails, just, hypFor } from './ch27-lab';

const fails = dumpFails(81, 'then', 1);
console.log('fails', fails);
const steps = stepsFor(81, 'then', 1);
console.log('n', steps.length);
for (const i of [49, 51, 131, 132]) {
  if (!steps[i] || !steps[i + 1]) continue;
  console.log('---', i);
  console.log('L', fp(steps[i]!));
  console.log('R', fp(steps[i + 1]!));
}

const hyp = hypFor(81, 1);
const L = fp(steps[131]!);
const R = fp(steps[132]!);
console.log('direct', just(81, L, R, hyp) ?? 'null');
