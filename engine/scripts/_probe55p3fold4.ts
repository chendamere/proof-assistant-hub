import { just, hypFor, fingerprint, ensure, stepsFor } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);
const hyp2 = hypFor(THM, 2);

// What does p2 unfold look like?
const p2 = stepsFor(55, 'then', 2);
for (let i = 0; i < p2.length - 1; i++) {
  const j = just(THM, p2[i]!, p2[i + 1]!, hyp2);
  if (j && (j.includes('4') || j.includes('25') || j.includes('52') || j.includes('spo'))) {
    console.log(i, j);
    console.log(' L', fingerprint(p2[i]!));
    console.log(' R', fingerprint(p2[i + 1]!));
  }
}

console.log('--- reverse unfold from opening ---');
const U =
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Rcpo(i;r_1), Rcpo(j;r_2),';
const V =
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), Rcpo(j;r_2),';
console.log('unfold', just(THM, U, V, hyp));
console.log('fold back', just(THM, V, U, hyp));

// p2 fold again
const p2L = ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, \\sim, IsCpo(j;r), Rcpo(i;r),';
const p2R = ',\\In \\Ps i, i \\nPu, IsCpo(i;r), \\sim, IsCpo(j;r), Rcpo(i;r),';
console.log('p2 fold', just(THM, p2L, p2R, hyp2));

// Same pattern with r1/r2
const p3L =
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
const p3R =
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log('p3 fold analog', just(THM, p3L, p3R, hyp));

// Can we drop without IsCj contiguous if we use a different arrangement?
// What if we first move IsCj left past IsCi, In, etc. to the front, then somehow...

// Skip-dup: have two copies? 
// Or: replace Rcpoj with ~ via drop when IsCj is not adjacent - use multi-atom rule?

// Check if IndependentItemReorder can move Rcpoj past multiple P atoms at once
import { matchesIndependentItemReorder } from '../src/inferenceRules/caseFocus.ts';

const L = ensure(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),'
);
const R = ensure(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1),'
);
console.log('ind reorder Rcpoj left past P', matchesIndependentItemReorder(L, R));
console.log('just', just(THM, L, R, hyp));

const R2 = ensure(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
);
console.log('ind swap Rcpos', matchesIndependentItemReorder(L, R2));
console.log('just swap', just(THM, L, R2, hyp));
