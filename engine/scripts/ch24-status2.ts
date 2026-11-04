import { just, stepsFor, fingerprint } from './ch24-lab.ts';

for (const thm of [24, 25, 27, 28, 29, 32, 35]) {
  let steps: string[];
  try {
    steps = stepsFor(thm, 'flat');
  } catch {
    console.log(`thm ${thm}: no flat steps key`);
    const table = JSON.parse(
      require('fs').readFileSync('proof-steps-table.json', 'utf8')
    ) as Record<string, string[]>;
    const keys = Object.keys(table).filter((k) =>
      k.startsWith(`Theorems_of_Delete_Node_Function::${thm}::`)
    );
    console.log(' keys', keys);
    for (const k of keys) {
      steps = table[k]!;
      const fails: number[] = [];
      for (let i = 0; i < steps.length - 1; i++) {
        if (!just(thm, steps[i]!, steps[i + 1]!)) fails.push(i);
      }
      console.log(`  ${k.slice(0, 80)}... steps=${steps.length} fails=${fails.length}`, fails.join(','));
      for (const i of fails) {
        console.log('   ', i, fingerprint(steps[i]!));
        console.log('    =>', fingerprint(steps[i + 1]!));
      }
    }
    continue;
  }
  const fails: number[] = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (!just(thm, steps[i]!, steps[i + 1]!)) fails.push(i);
  }
  console.log(`thm ${thm}: steps=${steps.length} fails=${fails.length}`, fails.join(','));
  for (const i of fails) {
    console.log(' ', i, fingerprint(steps[i]!));
    console.log('  =>', fingerprint(steps[i + 1]!));
  }
}
