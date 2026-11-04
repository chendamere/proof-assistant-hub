/** Fast scan of current Function_Cpo thm 38: derived or pinned rule, else FAIL. */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { ensure, indexFor } from './ch26-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const ids = [
  'function-cpo-2-porrnu',
  'function-cpo-5-r1sr2por',
  'function-cpo-20-msnpor',
  'function-cpo-21-mnsnpor',
  'function-cpo-23-mncrpor',
  'function-cpo-25-mncnpor',
  'rules-of-node-connectivity-194-incjins',
  'rules-of-node-connectivity-196-iujui',
  'rules-of-node-connectivity-105-incjinc',
  'rules-of-node-connectivity-14-incjjnc',
  'rules-of-node-connectivity-108-icjjncm',
  'rules-of-node-connectivity-122-icjini',
  'rules-of-node-connectivity-127-incjin',
  'theorems-of-node-null-comparison-56-iuiui',
  'theorems-of-node-null-comparison-57-inuinui',
  'theorems-of-node-null-comparison-62-iujui',
  'next-order-induction-35-nsiin',
  'rules-of-number-equal-relationship-72-inejmn',
  'create-next-prev',
  'theorems-of-operators-and-relationships-5-jujcj0',
  'theorems-of-operators-and-relationships-6-jnujcj0',
];
const byId = new Map([...axioms, ...definitions, ...theorems].map((r) => [r.id, r]));
const rules = ids.map((id) => byId.get(id)!).filter(Boolean);
const index = indexFor(38);
const fp = (s: string) => ensure(s).replace(/\s+/g, '');
function why(a: string, b: string, hyp: { leftSide: string; rightSide: string } | null) {
  if (fp(a) === fp(b)) return 'identity';
  if (matchesDerivedBbTransition(a, b)) return 'derived';
  if (hyp) {
    const r = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, { dagCache: index.dagCache });
    if (r.match) return 'hyp';
  }
  for (const rule of rules) {
    const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return rule.id;
  }
  return null;
}
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(data.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
const p = data.proofs[key][0];
const hyp = { leftSide: p.hypothesis.left, rightSide: p.hypothesis.right };
let n = 0;
for (const [part, steps, h] of [
  ['base', p.base, null],
  ['then', p.then, hyp],
] as const) {
  for (let i = 0; i < steps.length - 1; i++) {
    const w = why(steps[i], steps[i + 1], h);
    if (!w) {
      n++;
      console.log('FAIL', part, i);
    }
  }
}
console.log('pinFails', n);
