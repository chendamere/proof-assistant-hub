import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

const p23 = [
  fingerprint(base[2]!),
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,i \\Ps i_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),',
  // rcpo-45: park iPs after Rcpo
  ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,',
  // IsCpo past i0 Pu
  ',r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),i \\Ps i_0,',
  // restore iPs before Rcpo / to target shape
  ',r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,i \\Ps i_0,Rcpo(i_0;r_0),',
  ',r \\Ps r_0,IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),',
];
console.log('23');
checkPath(63, p23.map(ensure), true);

// Note last should equal base[3]
console.log('reach3', fingerprint(p23[p23.length - 1]!) === fingerprint(base[3]!));

// 9->10 reverse: from base[9] to base[10]
// base9: IsCpo, i Ps i0, r Ps r0, r0 Pu, i0 Pu, Rcpo, r Pne i
// base10: i Ps i0, i0 Pu, r Ps r0, IsCpo, r0 Pu, Rcpo, r Pne i
console.log('\n9->10');
const p910 = [
  fingerprint(base[9]!),
  // park iPs after Rcpo via rcpo-45
  ',IsCpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),i \\Ps i_0,r \\Pne i,',
  // need more gradual - first move iPs next to IsCpo,Rcpo
];
console.log(
  'rcpo45 from9',
  just(
    63,
    fingerprint(base[9]!),
    ',IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,'
  ) ?? 'FAIL'
);
console.log(
  'move iPs to after IsCpo',
  just(
    63,
    fingerprint(base[9]!),
    ',IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,'
  ) ?? 'FAIL'
);

const p910b = [
  fingerprint(base[9]!),
  // bubble iPs right to before Rcpo: IsCpo, r Ps, r0 Pu, i0 Pu, i Ps, Rcpo, Pne - no
  // IsCpo, i Ps, Rcpo contiguous - move other stuff out from between iPs and Rcpo
  ',IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  // now need IsCpo past... target has i0 Pu before IsCpo. Reverse of 23.
  // Get to: r Ps, IsCpo, i0 Pu, Rcpo, i Ps, ... then swap to r Ps, i0 Pu, IsCpo, Rcpo, i Ps
  ',r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),i \\Ps i_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
];
checkPath(63, p910b.map(ensure), true);
