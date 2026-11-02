import { ensure, prior, index, bb, IPU, A, B, D, E, TAIL } from './probe-ch16-122f1-lib';
import { checkInferenceRules } from '../src/inferenceRules';
import { tcBindings } from '../src/inferenceRules/tcBindings';
const r26 = prior.find((r) => r.id === 'rules-of-node-connectivity-26-bificj')!;
const ob = 'i \\Ob t_1';
const W = bb(IPU, B, D);
const cB = 't_1 \\Os,' + B;
const cD = 't_1 \\Os,' + D;
const a1 = `\\Ot s_1,${cB}`, b1 = `i \\Od s_1,${cB}`, c1 = `\\Ot s_1,${cD}`, d1 = `i \\Od s_1,${cD}`;
const before = (x: string) => E(bb(IPU, `${A},${W}`, `${ob},${x}`), TAIL);
const m3 = before(bb(IPU, bb('t_1 \\Pc j', a1, b1), bb('t_1 \\Pc j', c1, d1)));
const m4 = before(bb('t_1 \\Pc j', bb(IPU, a1, c1), bb(IPU, b1, d1)));
const chk = () => checkInferenceRules(m3, m4, r26.leftSide, r26.rightSide, { dagCache: index.dagCache }).match;
console.log('before binding', chk());
tcBindings.push({
  ruleLeft: r26.leftSide, ruleRight: r26.rightSide, stepLeft: m3, stepRight: m4,
  // rule R-shape Bb{m Pu}{Bb{i Pc j}{c1}{c3}}{Bb{i Pc j}{c2}{c4}} = m3
  bindings: { c_1: a1, c_3: b1, c_2: c1, c_4: d1 },
});
console.log('after binding', chk());
