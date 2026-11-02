import fs from 'fs';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';

const CO = [
  'Rules_of_Operators',
  'Rules of Three Fundamental Relationships',
  'Theorems_of_Relationship_of_Node_Value_Comparison',
  'Theorems_of_Node_Null_Comparison',
  'Theorems_of_Identical_Node_Comparison',
  'Rules_of_Empty_Branch_Function',
  'Swap_Theorems_of_Same_Operand',
  'Theorems_of_Operators_and_Relationships',
  'Next_Order_Induction',
  'Recursive_Function_R',
  'Previous_Order_Induction',
  'Recursive_Function_R_Prev',
  'Rules_of_Node_Ring',
  'Rules_of_Node_Connectivity',
  'Rules_of_Node_Continuity',
  'Rules_of_Relationship_of_Subnode',
];
function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const chapters = [
  'Rules_of_Relationship_of_Subnode',
  'Rules_of_Node_Connectivity',
  'Rules_of_Node_Continuity',
  'Tree_Order_Induction',
];
for (const ch of chapters) {
  const key = Object.keys(table).find((k) => k.startsWith(ch + '::122::'));
  if (!key) {
    console.log('NO KEY', ch);
    continue;
  }
  const steps = table[key]!;
  console.log('\n===', ch, 'steps=', steps.length);
  console.log(key.slice(0, 140));
  const thmPos = CO.indexOf(ch) * 100000 + 122;
  const all = [...axioms, ...definitions, ...theorems].map((r) => ({
    id: r.id,
    leftSide: r.leftSide,
    rightSide: r.rightSide,
    pos: posOf(r.id),
  }));
  const index = buildRuleIndex(
    all.filter((r) => r.pos < thmPos),
    new Map()
  );
  let fails = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const a = normalizeSpacing(steps[i]!);
    const b = normalizeSpacing(steps[i + 1]!);
    if (a === b) continue;
    const lib: string[] = [];
    for (const rule of getRulesForTransition(index, a, b)) {
      if (checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
        lib.push(rule.id);
    }
    const d = matchesDerivedBbTransition(a, b);
    if (!lib.length && !d) {
      fails++;
      console.log('FAIL', i);
      console.log(' L', a.slice(0, 160));
      console.log(' R', b.slice(0, 160));
    } else if (!lib.length && d) {
      console.log('DERIVED-ONLY', i);
    }
  }
  console.log('hard fails', fails);
}
