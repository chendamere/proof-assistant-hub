import { ensure, fingerprint } from './ch19-lab';
import { matchesCaseFocusOrMerge } from '../src/inferenceRules/caseFocus';

// duplicate local helpers by importing behavior via tests
const mid2 =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const branch =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';

console.log('simple if', matchesCaseFocusOrMerge(',\\Bb{if(j_1 \\Pu)}{,a,}{,b,},', ',b,'));
console.log('simple noif', matchesCaseFocusOrMerge(',\\Bb{j_1 \\Pu}{,a,}{,b,},', ',b,'));
console.log('focus', matchesCaseFocusOrMerge(mid2, branch));
console.log('focus ensure', matchesCaseFocusOrMerge(ensure(mid2), ensure(branch)));
console.log('fp equal arms?', fingerprint(branch) === fingerprint(', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'));

// Try bifiu-style empty true then focus?
const orFalse =
  ',\\Bb{if(j_1 \\Pu)}{,\\Or,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
console.log('orFalse→branch', matchesCaseFocusOrMerge(orFalse, branch));

// Library null-54/55?
import { just, hypFor } from './ch19-lab';
console.log('just orFalse→branch', just(148, orFalse, branch, hypFor(148)));
console.log('just mid2→orFalse', just(148, mid2, orFalse, hypFor(148)));
