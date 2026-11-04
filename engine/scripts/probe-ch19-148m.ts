import { just, ensure, hypFor, fingerprint } from './ch19-lab';
import { matchesCaseFocusOrMerge, matchesDerivedBbTransition, matchesCommonArmFactor } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);

const mid2 =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const branch =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
const branch2 =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';

console.log('caseFocus mid2→branch', matchesCaseFocusOrMerge(mid2, branch));
console.log('derived mid2→branch', matchesDerivedBbTransition(ensure(mid2), ensure(branch)));
console.log('just mid2→branch', just(148, mid2, branch, hyp));
console.log('fp mid2', fingerprint(mid2));
console.log('fp branch', fingerprint(branch));

// Try without leading space in branch
const branchB = ',j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
console.log('caseFocus mid2→branchB', matchesCaseFocusOrMerge(mid2, branchB));
console.log('just mid2→branchB', just(148, mid2, branchB, hyp));

// Factored path: keep prefix, take false
const mAdd =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const keepPrefixFalse =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
console.log('caseFocus mAdd→keepPrefixFalse', matchesCaseFocusOrMerge(mAdd, keepPrefixFalse));
console.log('commonArm mAdd→keepPrefixFalse', matchesCommonArmFactor(ensure(mAdd), ensure(keepPrefixFalse)));
console.log('derived mAdd→keepPrefixFalse', matchesDerivedBbTransition(ensure(mAdd), ensure(keepPrefixFalse)));
console.log('just mAdd→keepPrefixFalse', just(148, mAdd, keepPrefixFalse, hyp));
console.log('just mAdd→branch2', just(148, mAdd, branch2, hyp));

// empty true then drop
const emptyTrue =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
console.log('just mAdd→emptyTrue', just(148, mAdd, emptyTrue, hyp));
console.log('just emptyTrue→keepPrefixFalse', just(148, emptyTrue, keepPrefixFalse, hyp));
console.log('caseFocus emptyTrue→keepPrefixFalse', matchesCaseFocusOrMerge(emptyTrue, keepPrefixFalse));
console.log('just keepPrefixFalse→branch2', just(148, keepPrefixFalse, branch2, hyp));
