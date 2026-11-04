import { just, stepsFor, fingerprint, dumpFails } from './ch27-lab';

dumpFails(69, 'base');
const steps = stepsFor(69, 'base');
for (let i = 0; i < steps.length - 1; i++) {
  const j = just(69, steps[i]!, steps[i + 1]!);
  console.log(i, '->', i + 1, j, '\n ', fingerprint(steps[i]!), '\n ', fingerprint(steps[i + 1]!));
}

console.log(
  '\npu+rcpo intro',
  just(
    69,
    ',IsCpo(i;r), i \\Pu, i \\Os, &Tm(r),',
    ',IsCpo(i;r), i \\Pu, Rcpo(i;r), i \\Os, &Tm(r),'
  )
);

// Same at thm 70
console.log(
  'at 70',
  just(
    70,
    ',IsCpo(i;r), i \\Pu, i \\Os, &Tm(r),',
    ',IsCpo(i;r), i \\Pu, Rcpo(i;r), i \\Os, &Tm(r),'
  )
);

// Search which earlier rule introduces Rcpo beside Pu
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (!t.id.includes('rcpo') && !t.id.includes('function-cpo')) continue;
  if (!t.rightSide.includes('Rcpo') || !t.leftSide.includes('IsCpo')) continue;
  if (t.leftSide.includes('Rcpo')) continue;
  console.log(t.id, '\n L', t.leftSide, '\n R', t.rightSide);
}
