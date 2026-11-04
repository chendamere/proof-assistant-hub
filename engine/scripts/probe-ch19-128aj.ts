import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[43]!;
const R = s[44]!;
const BbL = L.slice(L.indexOf('\\Bb{'));
const BbR = R.slice(R.indexOf('\\Bb{'));

const a1 = L.replace(
  'i \\Oc i_0,i \\Oc i_1 , j \\Oc j_0, j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)',
  'i \\Oc i_0, j \\Oc j_0, i \\Oc i_1 , j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)'
);
const a2 = a1.replace(
  'i \\Oc i_1 , j \\Oc j_1, Rc(i_0; j_0), Rc(i_1; j_1)',
  'i \\Oc i_1 , Rc(i_0; j_0), j \\Oc j_1, Rc(i_1; j_1)'
);
const a3 = a2.replace(
  'i \\Oc i_1 , Rc(i_0; j_0), j \\Oc j_1, Rc(i_1; j_1)',
  'Rc(i_0; j_0), i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1)'
);
// a3 head: i Oc i0, j Oc j0, Rc0, i Oc i1, j Oc j1, Rc1 — matches R head
console.log('L→a1', just(128, L, a1));
console.log('a1→a2', just(128, a1, a2));
console.log('a2→a3', just(128, a2, a3));
console.log('head match R?', ensure(a3).startsWith(ensure(R).slice(0, ensure(R).indexOf('\\Bb{'))));

const a3head = a3.slice(0, a3.indexOf('\\Bb{'));
const a4 = a3head + BbR;
console.log('a3→a4 Os redistrib', just(128, a3, a4));
console.log('a4→R', just(128, a4, R), ensure(a4) === ensure(R));

// Os redistrib stepwise from a3's BbL to BbR
// L nested has all 4 Os; R nested has only i1,j1 Os; outer true has i0,j0 Os before nested
const b1 = a3.replace(
  '\\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
console.log('a3→b1 factor i0 j0 Os', just(128, a3, b1));
console.log('b1→R', just(128, b1, R), ensure(b1) === ensure(R));

const path = [L, a1, a2, a3, b1];
console.log('path', checkPath(128, [...path, R], null, true));
