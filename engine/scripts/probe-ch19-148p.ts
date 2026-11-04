import { matchesCaseFocusOrMerge } from '../src/inferenceRules/caseFocus';
import { just, hypFor } from './ch19-lab';

const mid2 =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const branch =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
console.log('focus mid2→branch', matchesCaseFocusOrMerge(mid2, branch));
console.log('just mid2→branch', just(148, mid2, branch, hypFor(148)));

// Also: clean Bb-only step (no Rq<1> junk) → branch
console.log('just mid2→branch no hyp', just(148, mid2, branch, null));
