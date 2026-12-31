/** Book order of the third edition. Keep in step with scripts/manuscript.js. */
export const CHAPTER_ORDER: string[] = [
  'Rules_of_Operators',
  'Rules of Three Fundamental Relationships',
  'Theorems_of_Relationship_of_Node_Value_Comparison',
  'Theorems_of_Node_Null_Comparison',
  'Theorems_of_Identical_Node_Comparison',
  'Swap_Theorems_of_Same_Operand',
  'Theorems_of_Operators_and_Relationships',
  'Rules_of_Empty_Branch_Function',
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
  'Axioms_of_Assign_Operator',
  'Rules_of_Assign_Operator_Temp_Space',
  'Theorems_of_Insert_Node_Function',
  'Theorems_of_Delete_Node_Function',
  'Theorems_of_Assign_Operator',
  'Function_Cpo',
  'Recursive_Function_Rcpo',
  'Addition',
  'Recursive_Function_Rcpm',
  'Multiplication',
  'Paradox',
];

/** Citation order overrides. The third edition needs none. */
export function earlyRulePosition(_ruleId: string, _chapterOrder: readonly string[]): number | null {
  return null;
}

const slugIndex = new Map(CHAPTER_ORDER.map((f, i) => [f.toLowerCase().replace(/[^a-z0-9]+/g, '-'), i]));
const UNKNOWN = 999999999;

/** Book position of a rule. Theorem ids are 0-based, positions are 1-based. */
export function rulePosition(id: string): number {
  const early = earlyRulePosition(id, CHAPTER_ORDER);
  if (early != null) return early;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  const ch = m ? slugIndex.get(m[1]!) : undefined;
  return ch === undefined ? UNKNOWN : ch * 100000 + parseInt(m![2]!, 10) + 1;
}

/** Book position of a proof-table key "chapter::number::statement". */
export function keyPosition(key: string): number {
  const [file = '', n = '0'] = key.split('::');
  const ch = CHAPTER_ORDER.indexOf(file);
  return ch < 0 ? UNKNOWN : ch * 100000 + (parseInt(n, 10) || 0);
}
