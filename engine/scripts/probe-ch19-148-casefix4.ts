import { just, hypFor, ensure } from './ch19-lab';
import { matchesCaseFocusOrMerge, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const r = String.raw;

// Use book-exact strings from tex (with if())
const caseBb = ensure(
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const fals = ensure(
  r`, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const before = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);

console.log('case→fals', matchesCaseFocusOrMerge(caseBb, fals), just(148, caseBb, fals, hyp));
console.log('before→case', matchesDerivedBbTransition(before, caseBb), just(148, before, caseBb, hyp));
console.log('before→fals direct', matchesCaseFocusOrMerge(before, fals), just(148, before, fals, hyp));

// What about without if() as extract produces?
const caseBb2 = ensure(caseBb.replace('\\Bb{if(j_1 \\Pu)}', '\\Bb{j_1 \\Pu}'));
const before2 = ensure(before.replace('\\Bb{if(j_1 \\Pu)}', '\\Bb{j_1 \\Pu}'));
console.log('noif case→fals', matchesCaseFocusOrMerge(caseBb2, fals), just(148, caseBb2, fals, hyp));
console.log('noif before→case', matchesDerivedBbTransition(before2, caseBb2), just(148, before2, caseBb2, hyp));
