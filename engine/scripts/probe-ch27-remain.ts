import { dumpFails } from './ch27-lab';

for (const t of [71, 81, 82, 83, 84]) {
  console.log('====', t);
  try {
    dumpFails(t, 'base');
  } catch (e) {
    console.log('base', (e as Error).message);
  }
  try {
    dumpFails(t, 'then');
  } catch (e) {
    console.log('then', (e as Error).message);
  }
  try {
    dumpFails(t, 'then', 1);
  } catch {}
  try {
    dumpFails(t, 'flat');
  } catch {}
}
