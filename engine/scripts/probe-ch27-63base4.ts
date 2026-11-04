import { just, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hop = (a: string, b: string) => just(63, a, b, null);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

show(
  'r0 Pu from IsCpo i0 Pu',
  ',IsCpo(i_0;r_0), i_0 \\Pu,',
  ',IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu,'
);
show(
  'with Rcpo',
  ',IsCpo(i_0;r_0), i_0 \\Pu, Rcpo(i_0;r_0),',
  ',IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0),'
);
show(
  'with Ps',
  ',r \\Ps r_0, IsCpo(i_0;r_0), i_0 \\Pu,',
  ',r \\Ps r_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu,'
);
show(
  'r Pu from r0',
  ',r \\Ps r_0, r_0 \\Pu,',
  ',r \\Ps r_0, r \\Pu,'
);
show(
  'i Pu from i0',
  ',i \\Ps i_0, i_0 \\Pu,',
  ',i \\Ps i_0, i \\Pu,'
);
show(
  'Pne from r Pu i Pu',
  ',r \\Pu, i \\Pu,',
  ',r \\Pu, i \\Pu, r \\Pne i,'
);
show(
  'Pne bare',
  ',r \\Pu, i \\Pu,',
  ',r \\Pne i,'
);

// Keep Rcpo, get r0 Pu another way
const S = ',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), IsCpo(i_0;r_0),';
show('r0 from expand?', S, ',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, Cpo(r_0), r_0 \\On, i_0 \\On, Rcpo(i_0;r_0), IsCpo(i_0;r_0),');
show(
  'after drop get r0 via thm',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, i_0 \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, r_0 \\Pu,'
);

// Original order: after i0 Pu next to Rcpo drop, then somehow r0 Pu
show(
  'orig 3->4',
  ',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), i_0 \\Pu, Rcpo(i_0;r_0),',
  ',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu,'
);
