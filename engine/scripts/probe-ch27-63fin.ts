import { just, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hop = (a: string, b: string) => just(63, a, b, null);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

const L = ',IsCpo(i_0;r_0), i \\Ps i_0, i \\Pu, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,';
show('Pu past iPs', L, ',IsCpo(i_0;r_0), i \\Pu, i \\Ps i_0, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,');
show(
  'Pu past IsCpo',
  ',IsCpo(i_0;r_0), i \\Pu, i \\Ps i_0, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,',
  ',i \\Pu, IsCpo(i_0;r_0), i \\Ps i_0, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,'
);
show(
  'IsCpo past iPs',
  ',i \\Pu, IsCpo(i_0;r_0), i \\Ps i_0, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,',
  ',i \\Pu, i \\Ps i_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,'
);
show(
  'rPs past Rcpo left',
  ',i \\Pu, i \\Ps i_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,',
  ',i \\Pu, i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,'
);
show(
  'rPs past IsCpo',
  ',i \\Pu, i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Pu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,'
);

// Also: move rPs left before add Rcpo - reorder while no Rcpo
show(
  'before Rcpo: get rPs in place',
  ',IsCpo(i_0;r_0), i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, r \\Pne i,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, r \\Pne i,'
);
