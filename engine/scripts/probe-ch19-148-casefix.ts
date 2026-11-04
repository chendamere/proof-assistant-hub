import { just, hypFor, ensure } from './ch19-lab';
import { matchesCaseFocusOrMerge, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const r = String.raw;

// Before case rewrite (factored In Ps outside)
const before = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);

// Case Bb with In Ps pushed into both arms
const caseBb = ensure(
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);

// False arm only
const fals = ensure(
  r`, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),`
);

console.log('before→caseBb just', just(148, before, caseBb, hyp));
console.log('before→caseBb derived', matchesDerivedBbTransition(before, caseBb));
console.log('caseBb→fals just', just(148, caseBb, fals, hyp));
console.log('caseBb→fals caseFocus', matchesCaseFocusOrMerge(caseBb, fals));
console.log('caseBb→fals derived', matchesDerivedBbTransition(caseBb, fals));

// Also try without if()
const caseBbNoIf = caseBb.replace('\\Bb{if(j_1 \\Pu)}', '\\Bb{j_1 \\Pu}');
const beforeNoIf = before.replace('\\Bb{if(j_1 \\Pu)}', '\\Bb{j_1 \\Pu}');
console.log('\nnoif before→case', just(148, beforeNoIf, caseBbNoIf, hyp), matchesDerivedBbTransition(beforeNoIf, caseBbNoIf));
console.log('noif case→fals', just(148, caseBbNoIf, fals, hyp), matchesCaseFocusOrMerge(caseBbNoIf, fals));
