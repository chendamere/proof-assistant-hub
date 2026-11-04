import { just, stepsFor, checkPath } from './ch19-lab';

const s = stepsFor(17, 'flat');
// After our edit, re-extract needed. Probe conceptual path:
const start = `, \\Blb{if(i \\Pne j)}{,}{,},`;
const withOt = `,\\Ot m, \\Blb{if(i \\Pne j)}{,}{,},`;
const unfolded = `,\\Ot m, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), \\Blb{if(i_0 \\Pe j_0)}{,i_0 \\Os, j_0 \\Os, }{, i_0 \\Os, j_0 \\Os, },`;
const midOt = `, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), \\Blb{if(i_0 \\Pe j_0)}{,i_0 \\Os, j_0 \\Os, }{, i_0 \\Os, j_0 \\Os, },`;
const bub1 = `,i \\Oc i_0, \\Ot m, j \\Oc j_0, Rc(i_0; j_0), \\Blb{if(i_0 \\Pe j_0)}{,i_0 \\Os, j_0 \\Os, }{, i_0 \\Os, j_0 \\Os, },`;
const bub2 = `,i \\Oc i_0, j \\Oc j_0,\\Ot m, Rc(i_0; j_0), \\Blb{if(i_0 \\Pe j_0)}{,i_0 \\Os, j_0 \\Os, }{, i_0 \\Os, j_0 \\Os, },`;

console.log('start→withOt', just(17, start, withOt));
console.log('withOt→unfolded', just(17, withOt, unfolded));
console.log('start→midOt', just(17, start, midOt));
console.log('midOt→unfolded', just(17, midOt, unfolded));
console.log('unfolded→bub1', just(17, unfolded, bub1));
console.log('bub1→bub2', just(17, bub1, bub2));
