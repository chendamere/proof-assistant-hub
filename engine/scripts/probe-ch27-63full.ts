import { checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

const full = [
  fingerprint(base[0]!),
  fingerprint(base[1]!),
  fingerprint(base[2]!),
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,Rcpo(i_0;r_0),IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[3]!),
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[4]!),
  fingerprint(base[5]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,',
  fingerprint(base[6]!),
  fingerprint(base[7]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  fingerprint(base[8]!),
  fingerprint(base[9]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[11]!),
  fingerprint(base[12]!),
];
console.log('n=', full.length);
const f = checkPath(63, full.map(ensure), true);
console.log(f < 0 ? 'BASE CLEAR' : 'stuck ' + f);

// emit TeX-ish lines for copy
if (f < 0) {
  console.log('\n--- TEX STEPS ---');
  for (const s of full) console.log(fingerprint(s));
}
