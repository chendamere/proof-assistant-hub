import { just, stepsFor, ensure } from './ch19-lab';
import { matchesDerivedBbTransition, matchesCommonArmFactor } from '../src/inferenceRules/caseFocus';
import { theorems } from '../../src/data/theorems';

const s = stepsFor(128, 'flat');
// Find the step that pushed Ps into arms
for (let i = 20; i < 28; i++) {
  const j = just(128, s[i]!, s[i + 1]!);
  console.log(i, '→', i + 1, j);
}

const id27 = theorems.find((t) => t.id.includes('identical-node-comparison-27'))!;
console.log('id27', id27.leftSide, '<->', id27.rightSide);

// common arm factor reverse = distribute Ps into arms
const L = s[27]!;
const mid = L.replace(
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, \\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('commonFactor', matchesCommonArmFactor(ensure(L), ensure(mid)));
console.log('derived', matchesDerivedBbTransition(ensure(L), ensure(mid)));

// Factor Ps out of nested? They're before nested in true arm, not inside nested.
// True: j0 Ps, i0 Ps, nestedBb
// False: i0 Ps, j0 Ps, Os...
// These are NOT common prefix (different order). After reorder false:
const a0 = L.replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os'
);
const mid2 = a0.replace(
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, j_0 \\Ps j_1, i_0 \\Ps i_1, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, \\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('a0→mid2 common', matchesCommonArmFactor(ensure(a0), ensure(mid2)));
console.log('a0→mid2 just', just(128, a0, mid2));
console.log('a0→mid2 derived', matchesDerivedBbTransition(ensure(a0), ensure(mid2)));
