import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[13]!;
const R = s[14]!;

// Push Pe Bb into outer Pu Bb both arms
const m1 = L.replace(
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}'
);
console.log('m1 push PeBb into Pu', just(140, L, m1));

// Alt: Pe Bb at end of each arm content
const m1b = L.replace(
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}',
  '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, }{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }{, \\Tc c_2,},}'
);
console.log('m1b PeBb end of arms', just(140, L, m1b));

// Which derived matched bare?
const bareL = `, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,},`;
const bareR = `, \\Bb{if(i_1 \\Pu)}{, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Tc a,}{, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Tc b,},`;
console.log('bare again', just(140, bareL, bareR));

const {
  matchesCommonArmFactor,
  matchesAtomIntoRelBbTrailing,
  matchesPeCopyIntoPuFalseArm,
  matchesDerivedBbTransition,
} = await import('../src/inferenceRules/caseFocus');
console.log('bare common', matchesCommonArmFactor(bareL, bareR));
console.log('bare atom', matchesAtomIntoRelBbTrailing(bareL, bareR));
console.log('bare peCopy', matchesPeCopyIntoPuFalseArm(bareL, bareR));
console.log('bare derived', matchesDerivedBbTransition(bareL, bareR));

// Order: Pu Bb then Pe Bb (as in L)
const bare2L = `, \\Bb{if(i_1 \\Pu)}{,\\Tc a,}{,\\Tc b,}, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`;
const bare2R = `, \\Bb{if(i_1 \\Pu)}{, \\Tc a, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},}{, \\Tc b, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},},`;
console.log('bare2 Pu then Pe', just(140, bare2L, bare2R));
console.log('bare2 common', matchesCommonArmFactor(bare2L, bare2R));
console.log('bare2 atom', matchesAtomIntoRelBbTrailing(bare2L, bare2R));
