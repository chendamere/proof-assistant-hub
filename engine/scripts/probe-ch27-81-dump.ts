import { dumpFails, stepsFor } from './ch27-lab';

// Post-renumber: statements formerly 80-83 are now 81-84
for (const thm of [81, 82, 83, 84]) {
  console.log('\n========', thm, '========');
  try {
    const b = stepsFor(thm, 'base');
    console.log('base0', b.length, 'fails', dumpFails(thm, 'base', 0));
    try {
      console.log('base1', dumpFails(thm, 'base', 1));
    } catch {}
    console.log('then0', dumpFails(thm, 'then', 0));
    try {
      console.log('then1', dumpFails(thm, 'then', 1));
    } catch {}
  } catch (e) {
    console.log('no ind', (e as Error).message);
    try {
      console.log('flat', dumpFails(thm, 'flat'));
    } catch (e2) {
      console.log('flat err', (e2 as Error).message);
    }
  }
}
