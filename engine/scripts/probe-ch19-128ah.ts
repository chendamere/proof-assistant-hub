import { just, stepsFor, ensure, checkPath } from './ch19-lab';
import { matchesAtomIntoRelBbTrailing, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(128, 'flat');
const L = s[27]!;
const R = s[28]!;

// Reverse of 23→24: pull both Ps from arms to just before Bb, keep outer before Rc
const mid = L.replace(
  'Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}',
  'Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}'
).replace('{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os', '{, i_0 \\Os');

console.log('helper', matchesAtomIntoRelBbTrailing(ensure(L), ensure(mid)));
console.log('derived', matchesDerivedBbTransition(ensure(L), ensure(mid)));
console.log('just', just(128, L, mid));

// one atom at a time reverse
const m1 = L.replace(
  'Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, j_0 \\Ps j_1, i_0 \\Ps i_1,',
  'Rc(i_1; j_1), j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,'
).replace('{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os', '{, i_0 \\Ps i_1, i_0 \\Os');
console.log('pull j0 keep outer', just(128, L, m1), matchesDerivedBbTransition(ensure(L), ensure(m1)));

const m2 = m1.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1,',
  'j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_0 \\Pe j_0)}{,'
).replace('{, i_0 \\Ps i_1, i_0 \\Os', '{, i_0 \\Os');
console.log('pull i0', just(128, m1, m2), matchesDerivedBbTransition(ensure(m1), ensure(m2)));

// m2 should be: outer Ps before Rc, Ps before Bb, arms clean
console.log('m2', m2.replace(/\s+/g, ' ').slice(0, 280));

// Drop before-Bb Ps: move past Rc to merge with outer? or drop via icmicn after bubbling
// First swap before-Bb to i0, j0 order matching outer
const m3 = m2.replace(
  'Rc(i_1; j_1), j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb',
  'Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb'
);
console.log('m2→m3', just(128, m2, m3));

// Move before-Bb Ps left past Rc to sit next to outer Ps, then somehow cancel duplicates?
const m4 = m3.replace(
  'i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0), Rc(i_1; j_1), i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb',
  'i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0), Rc(i_1; j_1), \\Bb'
);
console.log('m3→m4 past Rc', just(128, m3, m4));
