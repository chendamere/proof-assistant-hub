/**
 * Summarize and classify Tree_Order_Induction (ch17) fails.
 */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const CHAPTER = 'Tree_Order_Induction';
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
  'Tree_Order_Induction',
];

function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const fails = fs
  .readFileSync('engine/scripts/out/recheck-ch17.jsonl', 'utf8')
  .trim()
  .split(/\n/)
  .filter(Boolean)
  .map((l) => JSON.parse(l) as { key: string; step: number; part: string; left: string; right: string });

const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));

function thmNum(key: string) {
  return parseInt(key.split('::')[1]!, 10);
}

for (const f of fails) {
  const pos = CO.indexOf(CHAPTER) * 100000 + thmNum(f.key);
  const index = buildRuleIndex(
    all.filter((r) => r.pos < pos),
    new Map()
  );
  const L = ensure(f.left);
  const R = ensure(f.right);
  let just: string | null = null;
  if (L === R) just = 'identity';
  else if (matchesDerivedBbTransition(L, R)) just = 'derived';
  else {
    for (const rule of getRulesForTransition(index, L, R)) {
      if (checkInferenceRules(L, R, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match) {
        just = rule.id;
        break;
      }
    }
  }
  // soft?
  const soft = checkInferenceRules(L, R, ',\\Tc c_1,', ',\\Tc c_1,', { dagCache: index.dagCache }).match;
  console.log(`\n#${thmNum(f.key)} ${f.part} s${f.step} => ${just ?? 'FAIL'}${soft ? ' soft=Y' : ''}`);
  console.log(' L', L);
  console.log(' R', R);
}
