import { ensure, prior, index, bb, IPU, A, B, D, TAIL, E } from './probe-ch16-122f1-lib';
import { checkInferenceRules } from '../src/inferenceRules';
const R = (id: string) => prior.find((r) => r.id === id)!;
function t(id: string, mkA: (w: (x: string) => string) => string, mkB: (w: (x: string) => string) => string) {
  const r = R(id);
  const ctx: Record<string, (x: string) => string> = {
    top: (x) => E(x),
    inFalse: (x) => E(bb(IPU, `${A}`, x)),
    inFalseAfterAtom: (x) => E(bb(IPU, `${A}`, `${A},${x}`)),
    inFalseDeep: (x) => E(bb(IPU, `${A}`, `${A},${x},${B}`), TAIL),
  };
  for (const [n, w] of Object.entries(ctx)) {
    const a = mkA(w), b = mkB(w);
    const f = checkInferenceRules(a, b, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match;
    const g = checkInferenceRules(b, a, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match;
    console.log(id, n, 'fwd', f, 'rev', g);
  }
}
const c = (x: string) => bb('t_1 \\Pc j', x, `${x},z \\Od q`);
// null-15: Bb{i Pu}{Bb{m Pu}{c1}{c2}}{Bb{m Pu}{c3}{c4}} <-> Bb{m Pu}{Bb{i Pu}{c1}{c3}}{Bb{i Pu}{c2}{c4}}
t('theorems-of-node-null-comparison-15-bifiu',
  (w) => w(bb(IPU, bb('m \\Pu', 'a \\Od b1', 'a \\Od b2'), bb('m \\Pu', 'a \\Od b3', 'a \\Od b4'))),
  (w) => w(bb('m \\Pu', bb(IPU, 'a \\Od b1', 'a \\Od b3'), bb(IPU, 'a \\Od b2', 'a \\Od b4'))));
// null-50 dead arm
t('theorems-of-node-null-comparison-50-bifiu',
  (w) => w(bb(IPU, 'a \\Od b1', 'a \\Od b2')),
  (w) => w(bb(IPU, bb(IPU, 'a \\Od b1', 'a \\Od b3'), 'a \\Od b2')));
t('theorems-of-node-null-comparison-51-bifiu',
  (w) => w(bb(IPU, 'a \\Od b1', 'a \\Od b2')),
  (w) => w(bb(IPU, 'a \\Od b1', bb(IPU, 'a \\Od b3', 'a \\Od b2'))));
