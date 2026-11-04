import { stepsFor, checkPath, just, fingerprint } from './ch24-lab';
import fs from 'fs';

const steps = stepsFor(32, '');
console.log('n steps', steps.length);
const fail = checkPath(32, steps, true);
console.log(fail < 0 ? 'THM32 OK' : 'broke at ' + fail);
if (fail >= 0) {
  console.log('L', fingerprint(steps[fail]!));
  console.log('R', fingerprint(steps[fail + 1]!));
}

// Also dump keys for thm32 in table
const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
for (const k of Object.keys(table)) {
  if (k.includes('Delete_Node') && k.includes('::32::')) {
    console.log('KEY', k, 'len', table[k]!.length);
  }
}
