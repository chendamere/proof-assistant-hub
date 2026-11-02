import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { checkInferenceRules } from '../src/inferenceRules';
import { buildRuleIndex, getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { normalizeSpacing } from '../src/inferenceRules/utils';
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

function justify(thm: number, a0: string, b0: string) {
  const pos = CO.indexOf(CHAPTER) * 100000 + thm;
  const index = buildRuleIndex(
    all.filter((r) => r.pos < pos),
    new Map()
  );
  const A = ensure(a0);
  const B = ensure(b0);
  if (A === B) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      return rule.id;
  }
  return null;
}

const fails = fs
  .readFileSync('engine/scripts/out/recheck-ch17.jsonl', 'utf8')
  .trim()
  .split(/\n/)
  .map((l) => JSON.parse(l));

for (const f of fails.filter((x: { key: string }) => !x.key.includes('::34::'))) {
  const thm = parseInt(f.key.split('::')[1], 10);
  console.log(`\n#${thm} ${f.part} s${f.step}`);
  console.log(' L', ensure(f.left));
  console.log(' R', ensure(f.right));

  // Try one obvious mid for each pattern
  if (thm === 62 && f.step === 3) {
    const m = ensure(',i \\Oc i_1,i \\Oc i_2,i_1 \\Pb i,i_1 \\Pb i,i_2 \\Os,i_1 \\Os,');
    console.log(' mid Os past Pb?', justify(thm, f.left, m), '→', justify(thm, m, f.right));
  }
  if (thm === 62 && f.step === 15) {
    // create-copy discharge leaving Or
    console.log(' create-id?', justify(thm, f.left, f.right));
    const createId = all.find((r) => r.id === 'create-id')!;
    const createCopy = all.find((r) => r.id === 'create-copy')!;
    const idx = buildRuleIndex(
      all.filter((r) => r.pos < CO.indexOf(CHAPTER) * 100000 + thm),
      new Map()
    );
    console.log(
      'create-copy',
      checkInferenceRules(ensure(f.left), ensure(f.right), createCopy.leftSide, createCopy.rightSide, {
        dagCache: idx.dagCache,
      }).match
    );
    console.log('create-id', createId.leftSide, '↔', createId.rightSide);
  }
  if (thm === 64 && f.step === 2) {
    console.log(' atomInto/derived', justify(thm, f.left, f.right));
  }
  if (thm === 69 && f.step === 3 && f.part === 'base') {
    // bubble second i Pu right
    const m = ensure(',i \\Pu,i \\Oc r,i \\Ps r,i \\Pu,');
    console.log(' mid', justify(thm, f.left, m), '→R', justify(thm, m, f.right));
  }
}
