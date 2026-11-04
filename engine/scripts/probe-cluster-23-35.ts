import { just, stepsFor, fingerprint, ensure } from './ch24-lab.ts';
import {
  matchesIndependentItemReorder,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

function show(thm: number, part = 'flat') {
  const key = part === 'flat' ? 'flat' : part;
  // stepsFor uses proof-steps-table; for induction need special handling
  const steps = stepsFor(thm, key);
  console.log(`\n#### thm ${thm} part=${key} (${steps.length} steps)`);
  let fails = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const L = steps[i]!;
    const R = steps[i + 1]!;
    const j = just(thm, L, R);
    if (!j) {
      fails++;
      console.log(`FAIL ${i}->${i + 1}`);
      console.log('  L', fingerprint(L));
      console.log('  R', fingerprint(R));
      console.log('  reorder?', matchesIndependentItemReorder(ensure(L), ensure(R)));
      console.log('  derived?', matchesDerivedBbTransition(ensure(L), ensure(R)));
    }
  }
  if (fails === 0) console.log('ALL OK');
  else console.log(`fails=${fails}`);
}

for (const t of [23, 24, 25, 27, 28, 29, 31, 35]) show(t);

// thm 32 induction parts
import fs from 'fs';
const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
for (const k of Object.keys(table).filter((x) => x.startsWith('Theorems_of_Delete_Node_Function::32::'))) {
  console.log('\nkey', k, 'n=', table[k]!.length);
  const steps = table[k]!;
  let fails = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const j = just(32, steps[i]!, steps[i + 1]!);
    if (!j) {
      fails++;
      console.log(`FAIL ${i}->${i + 1}`);
      console.log('  L', fingerprint(steps[i]!));
      console.log('  R', fingerprint(steps[i + 1]!));
      console.log('  reorder?', matchesIndependentItemReorder(ensure(steps[i]!), ensure(steps[i + 1]!)));
    }
  }
  console.log(fails === 0 ? 'ALL OK' : `fails=${fails}`);
}
