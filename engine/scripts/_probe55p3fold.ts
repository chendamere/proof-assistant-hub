import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

// p2 fold check
const p2L = ',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, \\sim, IsCpo(j;r), Rcpo(i;r),';
const p2R = ',\\In \\Ps i, i \\nPu, IsCpo(i;r), \\sim, IsCpo(j;r), Rcpo(i;r),';
console.log('p2 fold', just(2, p2L, p2R, hypFor(2))); // wrong thm - use 55 hyp shape with r not r1

const hyp2 = hypFor(55, 2);
console.log('p2 fold thm55p2', just(55, p2L, p2R, hyp2));

// p3 analogue after drop: need IsCj Rcpoj contig then drop
// Target before drop:
const before =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), i \\On, Rcpo(i;r_1),';
const afterDrop =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, \\sim, IsCpo(j;r_2), i \\On, Rcpo(i;r_1),';
console.log('drop', just(THM, before, afterDrop, hyp));

// Move i On left past ~ IsCj? or ~ IsCj past i On right
const afterMove =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, \\sim, IsCpo(j;r_2), Rcpo(i;r_1),';
console.log('iOn past ~ IsCj', just(THM, afterDrop, afterMove, hyp));

// Can we fold from afterMove? Need IsCi next to Cpo trio
// Current: i nPu, Cpo, r1 On, In, IsCi, P, i On, ~, IsCj, Rcpoi
// Try rearrange to: In, i nPu, IsCi, Cpo, r1 On, i On, ~, IsCj, Rcpoi, P?
const foldL =
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
const foldR =
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log('fold with P after', just(THM, foldL, foldR, hyp));

const foldL2 =
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, \\sim, IsCpo(j;r_2), Rcpo(i;r_1),';
const foldR2 =
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, \\sim, IsCpo(j;r_2), Rcpo(i;r_1),';
console.log('fold with P between iOn and ~', just(THM, foldL2, foldR2, hyp));

const foldL3 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
const foldR3 =
  ',Rcpo(i;r_1), \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log('classic fold junk after', just(THM, foldL3, foldR3, hyp));

const foldL4 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
const foldR4 =
  ',\\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,';
console.log('fold In between iOn Rcpoi', just(THM, foldL4, foldR4, hyp));
