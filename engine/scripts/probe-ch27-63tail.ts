import { just, fingerprint as fp } from './ch27-lab';

const hop = (a: string, b: string) => just(63, a, b, null);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

const L = ',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,';
show('r0 past rPs left', L, ',i \\Ps i_0, IsCpo(i_0;r_0), r_0 \\Pu, r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,');
show(
  'then i0 past rPs',
  ',i \\Ps i_0, IsCpo(i_0;r_0), r_0 \\Pu, r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Ps i_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu, r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,'
);
show(
  'drop r0',
  ',i \\Ps i_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu, r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Ps i_0, IsCpo(i_0;r_0), i_0 \\Pu, r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,'
);
show(
  'drop Rcpo first',
  L,
  ',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, r \\Pne i,'
);
show(
  'IsCpo past rPs other dir',
  ',IsCpo(i_0;r_0), r \\Ps r_0,',
  ',r \\Ps r_0, IsCpo(i_0;r_0),'
);
show(
  'rPs past IsCpo bare',
  ',r \\Ps r_0, IsCpo(i_0;r_0),',
  ',IsCpo(i_0;r_0), r \\Ps r_0,'
);
