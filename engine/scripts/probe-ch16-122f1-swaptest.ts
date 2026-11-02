import { ensure, prior, index, bb, IPU } from './probe-ch16-122f1-lib';
import { checkInferenceRules } from '../src/inferenceRules';
// small isolated test: swap Bb{i Pu}{Bb{t Pc j}..}{Bb{t Pc j}..} <-> Bb{t Pc j}{Bb{i Pu}..}{Bb{i Pu}..}
const a = ensure(bb(IPU, bb('t_1 \\Pc j', 'x \\Od y', 'z \\Od w'), bb('t_1 \\Pc j', 'x \\Od y2', 'z \\Od w2')));
const b = ensure(bb('t_1 \\Pc j', bb(IPU, 'x \\Od y', 'x \\Od y2'), bb(IPU, 'z \\Od w', 'z \\Od w2')));
console.log('A', a); console.log('B', b);
for (const r of prior) {
  if (!/bifi|bifc|bifs|bifie|bifn|equiv-swap/.test(r.id) || !/Bb\{if\(.*Bb\{if/.test(r.leftSide)) continue;
  for (const [x, y] of [[a, b], [b, a]] as const) {
    const m = checkInferenceRules(x, y, r.leftSide, r.rightSide, { dagCache: index.dagCache }).match;
    if (m) console.log('MATCH', r.id, x === a ? 'a->b' : 'b->a');
  }
}
