import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

const p23 = [
  fingerprint(base[2]!),
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,i \\Ps i_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
  ',r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),i \\Ps i_0,Rcpo(i_0;r_0),',
  // swap now with iPs after pair
  ',r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,i \\Ps i_0,Rcpo(i_0;r_0),',
  // restore order to base[3]: i Ps i0, r Ps r0, IsCpo, i0 Pu, Rcpo
  ',r \\Ps r_0,IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),',
  ',IsCpo(i_0;r_0),r \\Ps r_0,i \\Ps i_0,i_0 \\Pu,Rcpo(i_0;r_0),',
  ',i \\Ps i_0,IsCpo(i_0;r_0),r \\Ps r_0,i_0 \\Pu,Rcpo(i_0;r_0),',
  fingerprint(base[3]!),
];
console.log('23');
checkPath(63, p23.map(ensure), true);

// full base path sketch
console.log('\nfull base attempt');
const full = [
  fingerprint(base[0]!),
  fingerprint(base[1]!),
  fingerprint(base[2]!),
  ...p23.slice(1),
  // 3->4
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[4]!),
  fingerprint(base[5]!),
  // 5->6 contig
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,',
  fingerprint(base[6]!),
  fingerprint(base[7]!),
  // 7->8
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  fingerprint(base[8]!),
  fingerprint(base[9]!),
  // 9->10: need IsCpo past i Ps with Rcpo - park?
];
checkPath(63, full.map(ensure), true);
