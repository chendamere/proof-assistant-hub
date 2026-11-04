import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

// Pre-nsiin state from our path (before nsiin), with Rcpoi then Rcpoj:
const pre =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),';

const seq = [
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(i;r_1), r_1 \\nPc r_2, Rcpo(j;r_2),',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(i;r_1), Rcpo(j;r_2), r_1 \\nPc r_2,',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1), j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2,',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2,',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, Rcpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2,',
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // nsiin
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(i;r_1), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // hyp
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // rev nsiin
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // IsCi past iOn
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // iOn past IsCj
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\On, Rcpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // iOn past Rcpoj
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // drop
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
  // iOn past ~ IsCj
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
];

let cur = pre;
let i = 0;
for (const next of seq) {
  const j = just(THM, cur, next, hyp);
  console.log(i, j, fingerprint(next).slice(0, 90));
  if (!j) break;
  cur = next;
  i++;
}

// continue to fold form from last success
if (i === seq.length) {
  const foldL =
    ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
  // from: i nPu, Cpo, r1 On, In, IsCi, i On, ~, IsCj, Rcpoi, P
  // need rearrange...
  const mid =
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\On, \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
  console.log('at mid for rearrange');
}
