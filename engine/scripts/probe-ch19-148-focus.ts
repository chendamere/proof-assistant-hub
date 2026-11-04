import { ensure } from './ch19-lab';
import {
  matchesCaseFocusOrMerge,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';
// @ts-expect-error debug internals if exported — else reimplement minimal
import * as cf from '../src/inferenceRules/caseFocus';

const clean =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const focused =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';

console.log('caseFocus', matchesCaseFocusOrMerge(ensure(clean), ensure(focused)));
console.log('derived', matchesDerivedBbTransition(ensure(clean), ensure(focused)));

// Try focusing TRUE arm instead
const trueArm =
  ', i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
console.log('focus true', matchesCaseFocusOrMerge(ensure(clean), ensure(trueArm)));

// Minimal Bb test
const mini = ',\\Bb{if(j_1 \\Pu)}{, a,}{, b,},';
console.log('mini→b', matchesCaseFocusOrMerge(ensure(mini), ensure(', b,')));
console.log('mini→a', matchesCaseFocusOrMerge(ensure(mini), ensure(', a,')));

const mini2 = ',\\Bb{j_1 \\Pu}{,j_1 \\nPu, x,}{,j_1 \\nPu, y,},';
console.log('mini2→false', matchesCaseFocusOrMerge(ensure(mini2), ensure(',j_1 \\nPu, y,')));

// Export keys
console.log('exports', Object.keys(cf).filter((k) => /arm|split|shell|focus/i.test(k)));
