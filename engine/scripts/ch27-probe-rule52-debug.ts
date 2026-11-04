import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const CHAPTER = 'Recursive_Function_Rcpo';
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
  'Recursive_Function_Rc',
  'Rules_of_Number_Equal_Relationship',
  'Rules_of_Number_More_Less_Than',
  'Rules_of_Assign_Operator_Temp_Space',
  'Axioms_of_Assign_Operator',
  'Theorems_of_Insert_Node_Function',
  'Theorems_of_Delete_Node_Function',
  'Theorems_of_Assign_Operator',
  'Function_Cpo',
  'Recursive_Function_Rcpo',
];
function ensure(s: string) {
  let t = normalizeSpacing(s).trim();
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
const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
const thmPos = CO.indexOf(CHAPTER) * 100000 + 81;
const r52 = all.find((r) => r.id.includes('rcpo-52'));
console.log('r52', r52);
console.log('thmPos', thmPos, 'r52.pos', r52?.pos, 'available', (r52?.pos ?? 0) < thmPos);

const index = buildRuleIndex(
  all.filter((r) => r.pos < thmPos),
  new Map()
);
const A = ensure(',IsCpo(i;r),Rcpo(i;r),');
const B = ensure(',IsCpo(i;r),');
const cands = getRulesForTransition(index, A, B);
console.log(
  'candidates',
  cands.length,
  cands.filter((c) => c.id.includes('52') || c.id.includes('spoircpo') || c.rightSide.includes('\\sim')).map((c) => c.id)
);
console.log(
  'sim candidates',
  cands.filter((c) => c.rightSide.includes('sim') || c.leftSide.includes('sim')).slice(0, 20).map((c) => ({ id: c.id, L: c.leftSide, R: c.rightSide }))
);

if (r52) {
  const r = checkInferenceRules(A, B, r52.leftSide, r52.rightSide, { dagCache: index.dagCache });
  console.log('direct check 52', r.match, r.error ?? r.matchPosition);
}

// Try with spaces matching theorems.ts
const r2 = checkInferenceRules(
  ',IsCpo(i;r), Rcpo(i;r),',
  ',IsCpo(i;r),',
  ',IsCpo(i;r), Rcpo(i;r),',
  ',\\sim, IsCpo(i;r),',
  { dagCache: index.dagCache }
);
console.log('spaced check', r2.match, r2.error);

// Reverse direction soft add
const r3 = checkInferenceRules(
  ',IsCpo(i;r),',
  ',IsCpo(i;r), Rcpo(i;r),',
  ',IsCpo(i;r), Rcpo(i;r),',
  ',\\sim, IsCpo(i;r),',
  { dagCache: index.dagCache }
);
console.log('reverse soft add check', r3.match, r3.error);
