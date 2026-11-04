import { ensure } from './ch19-lab';
import {
  matchesCommonArmFactor,
  matchesBbBinaryCaseProduct,
  matchesCaseFocusOrMerge,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

const r = String.raw;
const before = ensure(
  r`,\In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const caseBb = ensure(
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const fals = ensure(
  r`, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),`
);

console.log('factor(case,before) reverse', matchesCommonArmFactor(caseBb, before));
console.log('factor(before,case)', matchesCommonArmFactor(before, caseBb));
console.log('binaryCase', matchesBbBinaryCaseProduct(before, caseBb));
console.log('derived both ways', matchesDerivedBbTransition(before, caseBb), matchesDerivedBbTransition(caseBb, before));
console.log('caseFocus', matchesCaseFocusOrMerge(caseBb, fals));

// Stepwise: only push In Ps via ne-60 style
const mid1 = ensure(
  r`,i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{,\In \Ps i_1, i_1 \nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{,\In \Ps i_1, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
console.log('\npush InPs factor reverse?', matchesCommonArmFactor(mid1, before.replace('\\In \\Ps i_1, ', '')));
console.log('before→mid1 factor?', matchesCommonArmFactor(before, mid1));
console.log('mid1→before factor?', matchesCommonArmFactor(mid1, before));
