import { ensure, prior, index, bb, IPU, A, B, D, TAIL, E, loadFlat1 } from './probe-ch16-122f1-lib';
import { checkInferenceRules } from '../src/inferenceRules';
const r26 = prior.find((r) => r.id === 'rules-of-node-connectivity-26-bificj')!;
const ob = 'i \\Ob t_1';
const W = bb(IPU, B, D);
const cB = 't_1 \\Os,' + B;
const cD = 't_1 \\Os,' + D;
const inner = (f: (x: string) => string) => f(bb(IPU, bb('t_1 \\Pc j', `\\Ot s_1,${cB}`, `i \\Od s_1,${cB}`), bb('t_1 \\Pc j', `\\Ot s_1,${cD}`, `i \\Od s_1,${cD}`)));
const swapped = bb('t_1 \\Pc j', bb(IPU, `\\Ot s_1,${cB}`, `\\Ot s_1,${cD}`), bb(IPU, `i \\Od s_1,${cB}`, `i \\Od s_1,${cD}`));
const ctxs: Record<string, (x: string) => string> = {
  bare: (x) => E(x),
  withOb: (x) => E(ob, x),
  inFalseArm: (x) => E(bb(IPU, `${A},${W}`, `${ob},${x}`)),
  inFalseArmNoOb: (x) => E(bb(IPU, `${A},${W}`, x)),
  full: (x) => E(bb(IPU, `${A},${W}`, `${ob},${x}`), TAIL),
};
for (const [name, f] of Object.entries(ctxs)) {
  const a = f(bb(IPU, bb('t_1 \\Pc j', `\\Ot s_1,${cB}`, `i \\Od s_1,${cB}`), bb('t_1 \\Pc j', `\\Ot s_1,${cD}`, `i \\Od s_1,${cD}`)));
  const b = f(swapped);
  const m = checkInferenceRules(a, b, r26.leftSide, r26.rightSide, { dagCache: index.dagCache });
  const m2 = checkInferenceRules(b, a, r26.leftSide, r26.rightSide, { dagCache: index.dagCache });
  console.log(name, 'fwd', m.match, 'rev', m2.match);
}
