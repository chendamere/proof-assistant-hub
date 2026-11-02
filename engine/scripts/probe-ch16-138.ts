import { j, jMany, loadSteps, soft } from './probe-ch16-138-lib';

const steps = loadSteps();
console.log('steps', steps.length);
for (let i = 0; i + 1 < steps.length; i++) {
  const r = j(steps[i]!, steps[i + 1]!);
  const m = jMany(steps[i]!, steps[i + 1]!);
  console.log(`s${i}->s${i + 1}: ${r ?? 'FAIL'}${r ? '' : soft(steps[i]!, steps[i + 1]!) ? ' [soft]' : ''}  | ${m.slice(0, 4).join(' ')}`);
}
