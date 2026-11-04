import { dumpFails, stepsFor, fingerprint, just, hypFor } from './ch27-lab';

for (const thm of [80, 81, 82, 83]) {
  console.log('\n======== THM', thm, '========');
  try {
    const base = stepsFor(thm, 'base');
    console.log('base len', base.length);
    dumpFails(thm, 'base');
    // check multi-proof
    try {
      const b1 = stepsFor(thm, 'base', 1);
      console.log('proof1 base len', b1.length);
      dumpFails(thm, 'base', 1);
    } catch {}
    dumpFails(thm, 'then');
    try {
      dumpFails(thm, 'then', 1);
    } catch {}
  } catch (e) {
    console.log('induction fail', (e as Error).message);
    try {
      dumpFails(thm, 'flat');
    } catch (e2) {
      console.log('flat fail', (e2 as Error).message);
    }
  }
}
