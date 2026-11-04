import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const probes: [string, string, string][] = [
  ['same-subj Oa swap', ',t \\Oa j_1,t \\Oa j_2,', ',t \\Oa j_2,t \\Oa j_1,'],
  ['with nPu', ',t \\nPu,t \\Oa j_1,t \\Oa j_2,', ',t \\nPu,t \\Oa j_2,t \\Oa j_1,'],
  ['two nPu', ',t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,', ',t \\nPu,t \\nPu,t \\Oa j_2,t \\Oa j_1,'],
  ['Ins Ins expand', ',Ins(t;j_1),Ins(t;j_2),', ',t \\nPu,t \\Oa j_1,t \\nPu,t \\Oa j_2,'],
  ['Ins Ins expand2', ',Ins(t;j_1),Ins(t;j_2),', ',Ins(t;j_1),t \\nPu,t \\Oa j_2,'],
  ['Ins Ins direct', ',Ins(t;j_1),Ins(t;j_2),', ',Ins(t;j_2),Ins(t;j_1),'],
  ['via one expand', ',Ins(t;j_1),t \\nPu,t \\Oa j_2,', ',t \\nPu,t \\Oa j_1,t \\nPu,t \\Oa j_2,'],
  ['Oa swap after two expand', ',t \\nPu,t \\Oa j_1,t \\nPu,t \\Oa j_2,', ',t \\nPu,t \\Oa j_2,t \\nPu,t \\Oa j_1,'],
];
for (const [lab, a, b] of probes) console.log(lab, just(12, a, b) ?? 'FAIL');

// Search rules that swap two Oa with same first arg
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
const all = [...axioms, ...definitions, ...theorems];
console.log('\nrules with two Oa');
for (const r of all) {
  const s = r.leftSide + '=>' + r.rightSide;
  if ((s.match(/\\Oa/g) ?? []).length >= 2 && /j_1|j1/.test(s) && /j_2|j2/.test(s)) {
    if (r.pos !== undefined || true) {
      if (/assign|identical|swap|temp/i.test(r.id)) {
        console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
      }
    }
  }
}
