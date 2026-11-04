import { stepsFor, just } from './ch26-lab';

const steps = stepsFor(38, 'base');
for (let i = 0; i + 1 < steps.length; i++) {
  const a = steps[i]!, b = steps[i + 1]!;
  const ca = (a.match(/\\On/g) || []).length;
  const cb = (b.match(/\\On/g) || []).length;
  if (ca !== cb) {
    console.log(i, 'On', ca, '->', cb, just(38, a, b, null));
    if (ca < cb) {
      // show added context - first 200 chars of each
      console.log('  L', a.slice(0, 250));
      console.log('  R', b.slice(0, 250));
    }
  }
}

// Also dump fails
for (let i = 0; i + 1 < steps.length; i++) {
  const j = just(38, steps[i]!, steps[i + 1]!, null);
  if (!j || j === 'thm-empty-branch-null') {
    const a = steps[i]!, b = steps[i + 1]!;
    const ca = (a.match(/\\On/g) || []).length;
    const cb = (b.match(/\\On/g) || []).length;
    console.log('FAIL', i, 'On', ca, cb);
  }
}
