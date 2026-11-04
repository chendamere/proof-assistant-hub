import { just, fingerprint } from './ch24-lab.ts';
import fs from 'fs';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const targets = [24, 25, 27, 28, 29, 31, 32, 35];

for (const thm of targets) {
  const keys = Object.keys(table).filter((k) => k.startsWith(`Theorems_of_Delete_Node_Function::${thm}::`));
  for (const k of keys) {
    const steps = table[k]!;
    const fails: number[] = [];
    for (let i = 0; i < steps.length - 1; i++) {
      if (!just(thm, steps[i]!, steps[i + 1]!)) fails.push(i);
    }
    console.log(k, 'steps=' + steps.length, fails.length ? 'fails=' + fails.join(',') : 'OK');
    for (const i of fails) {
      console.log('  FAIL', i);
      console.log('  L', fingerprint(steps[i]!));
      console.log('  R', fingerprint(steps[i + 1]!));
    }
  }
}
