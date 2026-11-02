import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const a = normalizeSpacing(',i \\Ob t_2,t_2 \\Os,');
const b = normalizeSpacing(',');
const c = normalizeSpacing(', \\Bb{if(i \\Pb j)}{,\\Tc c_1,}{,\\Tc c_2,},');
console.log('27-28 soft', checkInferenceRules(a, b, ',\\Tc c_1,', ',\\Tc c_1,').match);
console.log('27-28 derived', matchesDerivedBbTransition(a, b));
console.log('28-29 soft', checkInferenceRules(b, c, ',\\Tc c_1,', ',\\Tc c_1,').match);
console.log('28-29 derived', matchesDerivedBbTransition(b, c));
console.log('a', a, 'b', b, 'c', c.slice(0, 40));
