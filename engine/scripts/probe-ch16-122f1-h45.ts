import { loadFlat1, ensure, fp, j, runPath, bb, A, B, C, D, IPU, TAIL, E } from './probe-ch16-122f1-lib';
const s = loadFlat1();
const L = ensure(s[45]!);
const R = ensure(s[46]!);
// null-50: Bb{c}{c1}{c2} -> Bb{c}{Bb{c}{c1}{c3}}{c2}
const m1 = E(bb(IPU, bb(IPU, `${A},${B}`, `${A},${D}`), `${C},${D}`), TAIL);
// null-51: Bb{c}{c1}{c2} -> Bb{c}{c1}{Bb{c}{c3}{c2}}
const m2 = E(bb(IPU, bb(IPU, `${A},${B}`, `${A},${D}`), bb(IPU, `${C},${B}`, `${C},${D}`)), TAIL);
console.log('m2==R', fp(m2) === fp(R));
runPath('45->46', [L, m1, m2]);
