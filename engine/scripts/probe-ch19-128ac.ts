import { just, stepsFor, ensure, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(128, 'flat');
const L = s[27]!;
const R = s[28]!;

// Pull Ps from both arms, keep outer Ps
const mid = L.replace(
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, \\Bb{if(i_1 \\Pe j_1)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('helper pull', matchesDerivedBbTransition(ensure(L), ensure(mid)));
console.log('L→mid', just(128, L, mid));

// one Ps at a time from arms
const t1 = L.replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}', '{, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}').replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, i_0 \\Ps i_1, i_0 \\Os'
);
console.log('drop j0 Ps both arms', just(128, L, t1), matchesDerivedBbTransition(ensure(L), ensure(t1)));

const t2 = t1.replace('{, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}', '{, \\Bb{if(i_1 \\Pe j_1)}').replace(
  '{, i_0 \\Ps i_1, i_0 \\Os',
  '{, i_0 \\Os'
);
console.log('drop i0 Ps both arms', just(128, t1, t2), matchesDerivedBbTransition(ensure(t1), ensure(t2)));

// from mid (=t2 hopefully) drop outer Ps
const u1 = mid.replace(', i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0)', ', j_0 \\Ps j_1, Rc(i_0; j_0)');
const u2 = u1.replace(', j_0 \\Ps j_1, Rc(i_0; j_0)', ', Rc(i_0; j_0)');
console.log('mid→u1', just(128, mid, u1));
console.log('u1→u2', just(128, u1, u2));
console.log('u2→R', just(128, u2, R), ensure(u2) === ensure(R));
console.log('mid==t2', ensure(mid) === ensure(t2));

// identical-27 style pull
console.log(
  'bare pull Ps from Pe Bb',
  just(
    128,
    `,i_0 \\Ps i_1, \\Bb{i_0 \\Pe j_0}{,i_0 \\Ps i_1,\\Tc a,}{,i_0 \\Ps i_1,\\Tc b,},`,
    `,i_0 \\Ps i_1, \\Bb{i_0 \\Pe j_0}{,\\Tc a,}{,\\Tc b,},`
  )
);
