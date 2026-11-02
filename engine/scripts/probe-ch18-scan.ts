import fs from 'fs';
import { j, makeIndex, ensure, CHAPTER } from './probe-ch18-lib';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { checkInferenceRules } from '../src/inferenceRules';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const induction = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<
    string,
    Array<{ base: string[]; then: string[]; hypothesis?: { left: string; right: string } }>
  >;
};

const thmNums = [
  ...new Set(
    Object.keys(induction.proofs)
      .filter((k) => k.startsWith(CHAPTER + '::'))
      .map((k) => Number(k.split('::')[1]))
  ),
].sort((a, b) => a - b);

let total = 0;
for (const n of thmNums) {
  const key = Object.keys(induction.proofs).find((k) => k.startsWith(`${CHAPTER}::${n}::`));
  if (!key) continue;
  const index = makeIndex(n);
  const proofs = induction.proofs[key]!;
  for (let pi = 0; pi < proofs.length; pi++) {
    const p = proofs[pi]!;
    for (const [part, steps] of [
      ['base', p.base],
      ['then', p.then],
    ] as const) {
      for (let i = 0; i < steps.length - 1; i++) {
        // include hyp as extra for then: try j first; if fail, allow hyp via check below
        let r = j(index, steps[i]!, steps[i + 1]!);
        if (!r && part === 'then' && p.hypothesis) {
          const hyp = checkInferenceRules(
            ensure(steps[i]!),
            ensure(steps[i + 1]!),
            p.hypothesis.left,
            p.hypothesis.right
          );
          if (hyp.match) r = 'induction-hypothesis';
        }
        if (!r) {
          total++;
          console.log(`FAIL ${n} ${pi}:${part} ${i}`);
          console.log(' L', ensure(steps[i]!).slice(0, 140));
          console.log(' R', ensure(steps[i + 1]!).slice(0, 140));
        }
      }
    }
  }
}

// flat theorems in table for this chapter
for (const key of Object.keys(table).filter((k) => k.startsWith(CHAPTER + '::'))) {
  const n = Number(key.split('::')[1]);
  if (induction.proofs[key]) continue; // induction handled above
  const steps = table[key]!;
  if (steps.length < 2) continue;
  const index = makeIndex(n);
  for (let i = 0; i < steps.length - 1; i++) {
    if (normalizeSpacing(steps[i]!) === ',' || normalizeSpacing(steps[i + 1]!) === ',') continue;
    const r = j(index, steps[i]!, steps[i + 1]!);
    if (!r) {
      total++;
      console.log(`FAIL flat ${n} ${i}`);
      console.log(' L', ensure(steps[i]!).slice(0, 140));
      console.log(' R', ensure(steps[i + 1]!).slice(0, 140));
    }
  }
}
console.log('TOTAL FAIL hops', total);
