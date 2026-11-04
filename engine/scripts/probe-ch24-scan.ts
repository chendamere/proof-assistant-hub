import fs from 'fs';
import { just, stepsFor, fingerprint, ensure } from './ch24-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const fails = [
  [6, 'flat', 5],
  [7, 'flat', 1],
  [15, 'flat', 2],
  [15, 'flat', 5],
  [15, 'flat', 10],
  [17, 'flat', 0],
  [17, 'flat', 5],
  [17, 'flat', 7],
  [17, 'flat', 10],
  [17, 'flat', 11],
  [17, 'flat', 13],
  [17, 'flat', 17],
  [18, 'flat', 5],
  [18, 'flat', 7],
  [19, 'flat', 1],
  [19, 'flat', 3],
  [20, 'flat', 0],
  [20, 'flat', 1],
  [20, 'flat', 3],
  [20, 'flat', 4],
  [20, 'flat', 5],
  [20, 'flat', 7],
  [21, 'flat', 0],
  [21, 'flat', 6],
  [22, 'flat', 2],
  [22, 'flat', 3],
  [22, 'flat', 4],
  [23, 'flat', 3],
  [23, 'flat', 4],
  [23, 'flat', 8],
  [23, 'flat', 9],
  [23, 'flat', 12],
  [23, 'flat', 14],
  [24, 'flat', 2],
  [25, 'flat', 4],
  [25, 'flat', 6],
  [25, 'flat', 8],
  [27, 'flat', 1],
  [27, 'flat', 2],
  [27, 'flat', 3],
  [27, 'flat', 4],
  [27, 'flat', 5],
  [27, 'flat', 8],
  [28, 'flat', 6],
  [28, 'flat', 7],
  [28, 'flat', 12],
  [29, 'flat', 7],
  [31, 'flat', 1],
  [31, 'flat', 3],
  [32, 'base', 1],
  [32, 'base', 3],
  [32, 'then', 2],
  [32, 'then', 4],
  [32, 'then', 21],
  [35, 'flat', 7],
] as const;

function stepsForPart(thm: number, part: string): string[] | null {
  const keys = Object.keys(table).filter((k) => k.startsWith(`Theorems_of_Delete_Node_Function::${thm}::`));
  if (part === 'flat' || part === '') {
    // single-path theorems: first key
    const k = keys[0];
    return k ? table[k]! : null;
  }
  // for base/then look in nested structure? steps are flat arrays; multi-branch stored differently
  // Verify script uses 'base'/'then' from extracted nested proofs
  const k = keys.find((x) => x.includes(part)) ?? keys[0];
  return k ? table[k]! : null;
}

for (const [thm, part, hop] of fails.slice(0, 12)) {
  const s = stepsFor(thm, part);
  if (!s || hop >= s.length - 1) {
    console.log(`thm${thm} ${part} hop${hop}: NO STEPS len=${s?.length}`);
    continue;
  }
  const A = s[hop]!;
  const B = s[hop + 1]!;
  const j = just(thm, A, B);
  const der = matchesDerivedBbTransition(ensure(A), ensure(B));
  console.log(`\n=== thm${thm} ${part} hop${hop} just=${j} der=${der}`);
  console.log('A', fingerprint(A));
  console.log('B', fingerprint(B));
}
