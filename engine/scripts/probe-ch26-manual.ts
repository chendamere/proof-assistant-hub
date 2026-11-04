/**
 * Verify hand-built and searched hops for Function_Cpo thm 35.
 * Prints the rule for each hop. Does not accept soft ebn.
 */
import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { ensure, indexFor } from './ch26-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, { then: string[]; hypothesis: { left: string; right: string } }[]>;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith('Function_Cpo::35::'))!;
const proof = data.proofs[key]![0]!;
const T = proof.then;
const hyp = { leftSide: proof.hypothesis.left, rightSide: proof.hypothesis.right };
const index = indexFor(35);
const byId = new Map([...axioms, ...definitions, ...theorems].map((r) => [r.id, r]));
const PIN = [
  'rules-of-node-connectivity-194-incjins',
  'rules-of-node-connectivity-127-incjin',
  'next-order-induction-35-nsiin',
  'next-order-induction-6-nsijn',
  'rules-of-node-connectivity-77-incjmnu',
  'rules-of-node-connectivity-76-incjmu',
  'theorems-of-node-null-comparison-53-bifiu',
  'theorems-of-node-null-comparison-56-iuiui',
  'theorems-of-node-null-comparison-57-inuinui',
];

function why(a: string, b: string): string | null {
  if (ensure(a).replace(/\s+/g, '') === ensure(b).replace(/\s+/g, '')) return 'identity';
  if (matchesDerivedBbTransition(a, b)) return 'derived';
  const hr = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, { dagCache: index.dagCache });
  if (hr.match && (hr.matchPosition?.instantiatedPatternLeft ?? hyp.leftSide).trim()) return 'hyp';
  for (const id of PIN) {
    const rule = byId.get(id);
    if (!rule) continue;
    const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
    if (r.match && (r.matchPosition?.instantiatedPatternLeft ?? rule.leftSide).trim()) return id;
  }
  return null;
}

function check(label: string, steps: string[]) {
  let bad = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const w = why(steps[i]!, steps[i + 1]!);
    console.log(`${w ? 'OK' : 'FAIL'} ${label} ${i} ${w ?? ''}`);
    if (!w) bad++;
  }
  return bad;
}

function bb(t: string, f: string) {
  return `,\\Bb{if( j \\Pu)}{,${t},}{,${f},},`;
}
const TRUE = '\\In \\Ps i, i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)';

const fa14 = [
  'j \\nPu, \\In \\Ps i, i \\nPc r, j \\nPc r, i \\nPu, i \\On, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, j \\nPc r, i \\nPu, \\In \\Ps i, i \\On, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, j \\nPc r, i \\nPu, i \\On, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, i \\nPu, j \\nPc r, i \\On, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, i \\nPu, i \\On, j \\nPc r, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\nPc r, i \\On, j \\nPc r, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, j \\nPc r, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, \\In \\Pn i, j \\nPc r, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, \\In \\Pn i, j \\On, j \\nPc r, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, j \\On, \\In \\Pn i, j \\nPc r, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, j \\On, i \\nPc r, \\In \\Pn i, j \\nPc r, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, j \\On, \\In \\Pn i, i \\nPc r, j \\nPc r, Rc(i;j), Cpo(r)',
];

const fa16 = [
  'j \\nPu, i \\nPu, i \\On, j \\On, \\In \\Pn i, i \\nPc r, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, i \\On, \\In \\Pn i, j \\On, i \\nPc r, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\On, j \\On, i \\nPc r, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\On, i \\nPc r, j \\On, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\On, i \\nPc r, j \\nPc r, j \\On, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\nPc r, i \\On, j \\nPc r, j \\On, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\nPc r, j \\nPc r, i \\On, j \\On, Cpo(r), Rc(i;j)',
  '\\In \\Ps i, i \\nPc r, j \\nPc r, j \\nPu, i \\nPu, i \\On, j \\On, Cpo(r), Rc(i;j)',
];

const TRUE33 = 'i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)';
const fa33 = [
  'j \\nPu, i \\nPc r, i \\nPs r, j \\nPc r, j \\nPs r, i \\nPu, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPc r, j \\nPc r, j \\nPs r, i \\nPu, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)',
  'i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)',
];

function fp(s: string) {
  return ensure(s).replace(/\s+/g, '');
}
let bad = 0;
const mids = JSON.parse(fs.readFileSync('out/ch26-mids.json', 'utf8')) as {
  '35:then': { index: number; mids: string[] }[];
};
for (const g of mids['35:then']) {
  bad += check(`searched ${g.index}`, [T[g.index]!, ...g.mids, T[g.index + 1]!]);
}
const p14 = fa14.map((f) => bb(TRUE, f));
const p16 = fa16.map((f) => bb(TRUE, f));
const p33 = fa33.map((f) => `,\\In \\Ps i,${bb(TRUE33, f).slice(1)}`);
console.log('ends14', fp(p14[0]!) === fp(T[14]!), fp(p14.at(-1)!) === fp(T[15]!));
console.log('ends16', fp(p16[0]!) === fp(T[16]!), fp(p16.at(-1)!) === fp(T[17]!));
console.log('ends33', fp(p33[0]!) === fp(T[33]!), fp(p33.at(-1)!) === fp(T[34]!));
bad += check('manual14', p14);
bad += check('manual16', p16);
bad += check('manual33', p33);
console.log(bad === 0 ? 'ALL OK' : `bad=${bad}`);
