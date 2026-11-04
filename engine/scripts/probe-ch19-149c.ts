import { just, stepsFor, checkPath } from './ch19-lab';

const s = stepsFor(149, 'flat');
const L = s[6]!;
const R = s[7]!;
console.log('L', L);
console.log('R', R);

// dropAdj → drop1: remove one of the adjacent Ps pair before Rc, keep one Ps after? 
// From probe path: dropAdj has two Ps before Rc and Pe after Rc
// drop1 has one Ps before Rc and Pe after
const m = L.replace('i_0 \\Ps j_0, i_0 \\Ps j_0, Rc(i_0;j_0), i_0 \\Ps j_0,', 'i_0 \\Ps j_0, Rc(i_0;j_0),');
console.log('direct-ish', just(149, L, m), '→R', just(149, m, R));

const m2 = L.replace('i_0 \\Ps j_0, i_0 \\Ps j_0, Rc', 'i_0 \\Ps j_0, Rc');
console.log('drop one before Rc', just(149, L, m2));
console.log('m2→R', just(149, m2, R));
console.log('m2', m2);

const m3 = L.replace(', i_0 \\Ps j_0, i_0 \\Pe j_0,', ', i_0 \\Pe j_0,');
console.log('drop after Rc', just(149, L, m3), just(149, m3, R));
