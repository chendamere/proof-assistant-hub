import fs from 'fs';
import { matchesPuSandwichNestRedistribute, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';

function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const key = Object.keys(table).find((k) => k.includes('Subnode::23::'))!;
const steps = table[key]!.map(ensure);
for (const i of [0, 1, 2, 3, 4]) {
  const a = steps[i]!;
  const b = steps[i + 1]!;
  console.log(
    `${i}->${i + 1}`,
    'redist=',
    matchesPuSandwichNestRedistribute(a, b),
    'derived=',
    matchesDerivedBbTransition(a, b)
  );
}
