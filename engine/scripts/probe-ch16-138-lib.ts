/** Shared helpers for probe-ch16-138* scripts (Rules_of_Relationship_of_Subnode thm 138). */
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

export const CHAPTER = 'Rules_of_Relationship_of_Subnode';
export const THM = 138;
export const CO = [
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

export function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
export function fp(s: string) {
  return ensure(s)
    .replace(/,\s+/g, ',')
    .replace(/\s+,/g, ',')
    .replace(/\{\s+/g, '{')
    .replace(/\s+\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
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

export const theoremPos = CO.indexOf(CHAPTER) * 100000 + THM;
export const all = [...axioms, ...definitions, ...theorems].map((r) => ({
  id: r.id,
  leftSide: r.leftSide,
  rightSide: r.rightSide,
  pos: posOf(r.id),
}));
// Key ::138:: is theorem id rules-of-relationship-of-subnode-136 (id+2), which sits at pos 137 < 138; exclude the theorem itself (circular).
export const SELF_ID = 'rules-of-relationship-of-subnode-136-ibjbift';
export const prior = all.filter((r) => r.pos < theoremPos && r.id !== SELF_ID);
export const index = buildRuleIndex(prior, new Map());

export function loadSteps(): string[] {
  const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
  const key = Object.keys(table).find((k) => k.startsWith(CHAPTER + '::' + THM + '::'))!;
  return table[key]!;
}

/** Library rule ids that justify a->b (all matches; excludes nothing). */
export function libAll(a0: string, b0: string): string[] {
  const A = ensure(a0);
  const B = ensure(b0);
  const out: string[] = [];
  for (const rule of getRulesForTransition(index, A, B)) {
    if (checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: index.dagCache }).match)
      out.push(rule.id);
  }
  return out;
}
export function soft(a0: string, b0: string): boolean {
  return checkInferenceRules(ensure(a0), ensure(b0), ',\\Tc c_1,', ',\\Tc c_1,', { dagCache: index.dagCache }).match;
}
/** Justify one hop: identity | rule id | DERIVED | null  (thm-empty-branch-null = soft ebn, treated as not allowed). */
export function j(a0: string, b0: string): string | null {
  const A = ensure(a0);
  const B = ensure(b0);
  if (fp(A) === fp(B)) return 'identity';
  const ids = libAll(A, B).filter((x) => x !== 'thm-empty-branch-null');
  if (ids.length) return ids[0]!;
  if (matchesDerivedBbTransition(A, B)) return 'DERIVED';
  return null;
}
export function jMany(a0: string, b0: string): string[] {
  const A = ensure(a0);
  const B = ensure(b0);
  const out = libAll(A, B).filter((x) => x !== 'thm-empty-branch-null');
  if (matchesDerivedBbTransition(A, B)) out.push('DERIVED');
  return out;
}

/** Book-style spacing, as it would be inserted into TeX. */
export function bookBody(expr: string) {
  let body = normalizeSpacing(fromOperatorFirst(expr)).trim();
  if (!body.startsWith(',')) body = ',' + body;
  if (!body.endsWith(',')) body = body + ',';
  return body.replace(/,(?!\s)/g, ', ').replace(/,\s+$/, ',');
}

/** Run a hand-written mid sequence (first and last are the fail endpoints); print per-hop justification. */
export function runPath(name: string, seq: string[], opts: { quiet?: boolean } = {}) {
  console.log(`\n=== ${name} ===`);
  const book = seq.map(bookBody);
  const rules: string[] = [];
  let ok = true;
  for (let i = 0; i + 1 < book.length; i++) {
    const a = book[i]!;
    const b = book[i + 1]!;
    const many = jMany(a, b);
    const r = fp(a) === fp(b) ? 'IDENTITY(no-op)' : many[0] ?? null;
    const s = r ? '' : soft(a, b) ? ' [soft-only]' : '';
    if (!opts.quiet || !r) console.log(`  h${i}: ${r ?? 'FAIL'}${s}  (all: ${many.join(' | ') || '-'})`);
    rules.push(r ?? 'FAIL');
    if (!r) ok = false;
  }
  const derivedOnly = rules.filter((x) => x === 'DERIVED').length;
  console.log(`  => ${ok ? 'ALL JUSTIFIED' : 'HAS FAILS'}${derivedOnly ? ` (derived hops: ${derivedOnly})` : ''}`);
  return { ok, rules, mids: book };
}

/** Top-level comma split. */
export function tops(e: string): string[] {
  const items: string[] = [];
  let d = 0;
  let s = 0;
  const x = ensure(e);
  for (let i = 0; i < x.length; i++) {
    if (x[i] === '{') d++;
    else if (x[i] === '}') d--;
    else if (x[i] === ',' && d === 0) {
      const p = x.slice(s, i).trim();
      if (p) items.push(p);
      s = i + 1;
    }
  }
  const t = x.slice(s).trim();
  if (t) items.push(t);
  return items;
}
export function join(items: string[]) {
  return ensure(',' + items.join(',') + ',');
}
export function saveMids(name: string, hops: string[], mids: string[]) {
  const f = 'engine/scripts/out/probe-138-mids.json';
  const all: Record<string, unknown> = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  all[name] = { hops, mids };
  fs.writeFileSync(f, JSON.stringify(all, null, 1));
}

