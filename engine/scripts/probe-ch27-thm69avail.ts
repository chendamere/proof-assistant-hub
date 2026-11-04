import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { CO, ensure, fingerprint } from './ch27-lab';

function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));

const t69 = all.find((r) => r.id.includes('rcpo-69'));
console.log('t69', t69?.id, 'pos', t69?.pos);
console.log('chapter idx', CO.indexOf('Recursive_Function_Rcpo'));

for (const thm of [69, 70, 71, 72]) {
  const pos = CO.indexOf('Recursive_Function_Rcpo') * 100000 + thm;
  const avail = all.filter((r) => r.pos < pos);
  console.log(`thm ${thm} cutoff=${pos} t69 avail=${avail.some((r) => r.id === t69?.id)} count=${avail.length}`);
}

const A = ensure(',IsCpo(j;r), j \\Os, &Tm(r),');
const B = ensure(',IsCpo(j;r), Rcpo(j;r), j \\Os, &Tm(r),');
console.log('fpA', fingerprint(A));
console.log('fpB', fingerprint(B));
console.log('t69 L', t69?.leftSide);
console.log('t69 R', t69?.rightSide);

const pos = CO.indexOf('Recursive_Function_Rcpo') * 100000 + 71;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
  new Map()
);
const rules = getRulesForTransition(index, A, B);
console.log(
  'candidate rules',
  rules.slice(0, 20).map((r) => r.id)
);
for (const rule of rules) {
  const r = checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
  if (r.match) {
    console.log('MATCH', rule.id);
    break;
  }
}
// direct check against t69
if (t69) {
  const r = checkInferenceRules(A, B, t69.leftSide, t69.rightSide, { dagCache: index.dagCache });
  console.log('direct t69 match', r.match, r.matchPosition);
}
console.log('derived', matchesDerivedBbTransition(A, B));

// Also try with i instead of j
const A2 = ensure(',IsCpo(i;r), i \\Os, &Tm(r),');
const B2 = ensure(',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),');
if (t69) {
  const r = checkInferenceRules(A2, B2, t69.leftSide, t69.rightSide, { dagCache: index.dagCache });
  console.log('direct t69 with i', r.match);
}
