import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');
const p23 = [
  fingerprint(base[2]!),
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[3]!),
];
console.log('23');
checkPath(63, p23.map(ensure), true);

// assemble full base
const full = [
  fingerprint(base[0]!),
  fingerprint(base[1]!),
  ...p23,
  // 3->4
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[4]!),
  fingerprint(base[5]!),
  // 5->6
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
  // 9->10 reverse of 23-style: need i0 Pu before IsCpo with Rcpo
  // base9: IsCpo, i Ps, r Ps, r0 Pu, i0 Pu, Rcpo, Pne
  // Get IsCpo past Rcpo, drop, reorder, add
  ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[10]!),
  // 10->11: drop r0 Pu then i0->i
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[11]!),
  fingerprint(base[12]!),
];
console.log('\nfull');
checkPath(63, full.map(ensure), true);
