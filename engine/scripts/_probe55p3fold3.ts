import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);
const hyp2 = hypFor(THM, 2);

const tests: [string, string, string, ReturnType<typeof hypFor>][] = [
  [
    'bare fold',
    ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',Rcpo(i;r_1),',
    hyp,
  ],
  [
    'fold with In IsCi before',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Rcpo(i;r_1),',
    hyp,
  ],
  [
    'fold with P after Rcpoi',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    hyp,
  ],
  [
    'fold with IsCj Rcpoj after Rcpoi',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2),',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Rcpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2),',
    hyp,
  ],
  [
    'p2 exact fold',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, \\sim, IsCpo(j;r), Rcpo(i;r),',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r), \\sim, IsCpo(j;r), Rcpo(i;r),',
    hyp2,
  ],
  [
    'p2 fold without ~',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(i;r),',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r),',
    hyp2,
  ],
  [
    'p2 fold contiguous no junk',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), IsCpo(j;r),',
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), IsCpo(j;r),',
    hyp2,
  ],
];

for (const [n, L, R, h] of tests) {
  console.log(n, just(THM, L, R, h));
}
