import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

const tests: [string, string, string][] = [
  [
    'fold with IsCj Rcpoj between iOn and Rcpoi',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    'fold with only Rcpoj between',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(j;r_2), Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Rcpo(j;r_2), Rcpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    'fold classic contiguous then junk',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    'fold without IsCi in middle',
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',Rcpo(i;r_1), \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
  [
    'fold p2-style with P after, no ~',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  ],
];

for (const [n, L, R] of tests) {
  console.log(n, just(THM, L, R, hyp));
}

// Can we get to classic contiguous: i nPu, Cpo, r1 On, i On, Rcpoi with junk AFTER?
// From post-hyp: need to clear IsCi,IsCj,P,Rcpoj,In from between r1 On and i On/Rcpoi
// We had i On before Rcpoi with Rcpoj before i On: ..., Rcpoj, i On, Rcpoi
// If we could get Rcpoj AFTER Rcpoi without swapping them directly...

// After drop+restore of something else?
// Or: unfold Rcpoi (already unfolded), fold when contiguous.

// From state after moving i On to before Rcpoi (with Rcpoj before i On):
// i nPu, Cpo, r1 On, In, IsCi, IsCj, P, Rcpoj, i On, Rcpoi
// Can we move In,IsCi,IsCj,P,Rcpoj LEFT past r1 On / Cpo / nPu to before the unfold?

console.log(
  'In past r1 On left',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    hyp
  )
);
