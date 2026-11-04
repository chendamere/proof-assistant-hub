import fs from 'fs';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { indexFor } from './ch26-lab';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { checkInferenceRules } from '../src/inferenceRules';

const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(data.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
const base = data.proofs[key][0].base as string[];
const a = base[5];
const b = base[6];
console.log('derived', matchesDerivedBbTransition(a, b));
const index = indexFor(38);
const rules = getRulesForTransition(index, a, b);
console.log('candidates', rules.length);
let hit = '';
for (const rule of rules) {
  if (rule.id === 'thm-empty-branch-null') continue;
  try {
    const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) {
      hit = rule.id;
      break;
    }
  } catch (e) {
    console.log('throw', rule.id, e instanceof Error ? e.message : e);
    break;
  }
}
console.log('rule', hit || 'none');
