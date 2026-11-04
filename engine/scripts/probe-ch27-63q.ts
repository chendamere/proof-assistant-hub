import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');
const start = ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,';

console.log(
  'drop direct',
  just(63, start, ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),r \\Pne i,') ?? 'FAIL'
);
console.log(
  'reorder IsCpo near r0Pu',
  just(
    63,
    start,
    ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,'
  ) ?? 'FAIL'
);
console.log(
  'drop after',
  just(
    63,
    ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
    ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,'
  ) ?? 'FAIL'
);

const p = [
  fingerprint(base[9]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[11]!),
];
console.log('\n9->11');
checkPath(63, p.map(ensure), true);
