import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { CO, ensure } from './ch27-lab';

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
const pos = CO.indexOf('Recursive_Function_Rcpo') * 100000 + 65;
const index = buildRuleIndex(
  all.filter((r) => r.pos < pos),
  new Map()
);

const pairs: [string, string][] = [
  [',&Fam(r), Cpo(r),', ',Cpo(r), &Fam(r),'],
  [',&Fam(r), Cpo(r), r \\On,', ',Cpo(r), &Fam(r), r \\On,'],
  [',i \\nPu, &Fam(r), Cpo(r),', ',i \\nPu, Cpo(r), &Fam(r),'],
  [',&Fam(r), Rcpo(i;r),', ',Rcpo(i;r), &Fam(r),'],
  [
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), &Fam(r), r \\On, i \\On, Rcpo(i;r),',
  ],
];

for (const [a, b] of pairs) {
  const A = ensure(a);
  const B = ensure(b);
  console.log('\n===', a.slice(0, 50));
  console.log('derived', matchesDerivedBbTransition(A, B));
  const rules = getRulesForTransition(index, A, B);
  let hit = false;
  for (const rule of rules) {
    const r = checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match) {
      console.log('MATCH', rule.id, 'L=', rule.leftSide, 'R=', rule.rightSide);
      hit = true;
      break;
    }
  }
  if (!hit) console.log('no match among', rules.length, 'candidates; first', rules.slice(0, 5).map((r) => r.id));
}

// List all Fam+Cpo rules
console.log('\nFam rules involving Cpo or R:');
for (const t of theorems) {
  if (!t.id.includes('assign-operator-temp-space')) continue;
  if (!t.leftSide.includes('&Fam')) continue;
  if (t.leftSide.includes('Cpo') || t.rightSide.includes('Cpo') || /\bR\(/.test(t.leftSide)) {
    console.log(t.id, t.leftSide, '=>', t.rightSide);
  }
}
