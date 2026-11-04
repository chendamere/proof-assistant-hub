/**
 * Official-order check for one Function_Cpo theorem (base + then).
 * Skips soft ebn. A throw aborts that step, matching verify-all-chapters.
 */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { indexFor } from './ch26-lab';

const n = Number(process.argv[2] || '35');
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, { base: string[]; then: string[]; hypothesis: { left: string; right: string } | null }[]>;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith(`Function_Cpo::${n}::`));
if (!key) throw new Error('missing ' + n);
const proof = data.proofs[key]![0]!;
const index = indexFor(n);
const hyp =
  proof.hypothesis?.left && proof.hypothesis.right
    ? { leftSide: proof.hypothesis.left, rightSide: proof.hypothesis.right }
    : null;

function hop(a: string, b: string, useHyp: boolean): string | null {
  if (a.replace(/\s+/g, '') === b.replace(/\s+/g, '')) return 'identity';
  try {
    if (useHyp && hyp) {
      const r = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, { dagCache: index.dagCache });
      if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? 'x').trim()) return 'hyp';
    }
    for (const rule of getRulesForTransition(index, a, b)) {
      if (rule.id === 'thm-empty-branch-null') continue;
      const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
      if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return rule.id;
    }
    if (matchesDerivedBbTransition(a, b)) return 'derived';
  } catch (e) {
    return 'THROW ' + (e instanceof Error ? e.message : String(e));
  }
  return null;
}

function run(part: string, steps: string[], useHyp: boolean) {
  let bad = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const t0 = performance.now();
    const w = hop(steps[i]!, steps[i + 1]!, useHyp);
    const ms = (performance.now() - t0).toFixed(0);
    if (!w || w.startsWith('THROW')) {
      bad++;
      console.log(`FAIL ${part} ${i} ${ms}ms ${w ?? ''}`);
    } else if (Number(ms) > 3000) {
      console.log(`slow ${part} ${i} ${w} ${ms}ms`);
    }
  }
  console.log(`${part} fails=${bad} steps=${steps.length}`);
  return bad;
}

const b = run('base', proof.base, false);
const t = run('then', proof.then, true);
console.log(b + t === 0 ? 'THEOREM OK' : `THEOREM FAILS ${b + t}`);
process.exit(b + t === 0 ? 0 : 1);
