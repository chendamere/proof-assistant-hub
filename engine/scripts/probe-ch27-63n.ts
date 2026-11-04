import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

const p910 = [
  fingerprint(base[9]!),
  ',i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[10]!),
];
console.log('910');
checkPath(63, p910.map(ensure), true);
console.log(
  'IsCpo past r0Pu',
  just(
    63,
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
    fingerprint(base[10]!)
  ) ?? 'FAIL'
);
