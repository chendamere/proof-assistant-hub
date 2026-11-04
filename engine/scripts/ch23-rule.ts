/** npx tsx engine/scripts/ch23-rule.ts <ruleId> "A" "B" — test one specific rule */
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { checkInferenceRules } from '../src/inferenceRules';
import { ensure } from './ch23-lab';

const rule = [...axioms, ...definitions, ...theorems].find((r) => r.id === process.argv[2]);
if (!rule) throw new Error('no rule');
const r = checkInferenceRules(ensure(process.argv[3]!), ensure(process.argv[4]!), rule.leftSide, rule.rightSide, {});
console.log(r.match ? 'MATCH' : 'NO MATCH', rule.leftSide, '=>', rule.rightSide);
