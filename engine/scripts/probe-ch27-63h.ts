import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');
console.log('IsCpo Rcpo swap', just(63, ',IsCpo(i_0;r_0),Rcpo(i_0;r_0),', ',Rcpo(i_0;r_0),IsCpo(i_0;r_0),') ?? 'FAIL');

// From base2: move IsCpo past Rcpo to end, then i0 Pu next to Rcpo, drop, reorder, add back
const p = [
  fingerprint(base[2]!),
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),r \\Ps r_0,IsCpo(i_0;r_0),',
  ',i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Ps r_0,',
  // drop Rcpo
  ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),r \\Ps r_0,',
  // IsCpo past i0 Pu (no Rcpo)
  ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,r \\Ps r_0,',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  // add r0 Pu (rcpo-3) then Rcpo for base4/5 path - or add Rcpo next to i0 Pu for base3
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),',
];
console.log('\npath');
checkPath(63, p.map(ensure), true);
console.log('eq3', fingerprint(p[p.length - 1]!) === fingerprint(base[3]!));
