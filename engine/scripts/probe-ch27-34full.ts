import { hypFor, checkPath, ensure, fingerprint, stepsFor, dumpFails } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');
const base = stepsFor(34, 'base');

const thenPath = [
  // 0->1
  fingerprint(then[0]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,i \\nPu,Rcpo(i;r),',
  fingerprint(then[1]!),
  fingerprint(then[2]!),
  // 2->3
  ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  fingerprint(then[3]!),
  fingerprint(then[4]!),
  fingerprint(then[5]!),
  // 5->14 skip dup
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  fingerprint(then[14]!),
  fingerprint(then[15]!),
  // 15->16
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  fingerprint(then[16]!),
];

console.log('THEN full n=', thenPath.length);
const tf = checkPath(34, thenPath.map(ensure), true, hyp);
console.log(tf < 0 ? 'THEN CLEAR' : 'THEN stuck ' + tf);

const basePath = [
  fingerprint(base[0]!),
  ',IsCpo(i;r),i \\Pu,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),j \\nPs r,i \\Pu,j \\On,Rcpo(i;r),',
  fingerprint(base[1]!),
  fingerprint(base[2]!),
  fingerprint(base[3]!),
  fingerprint(base[4]!),
  ',IsCpo(i;r),i \\Pu,j \\nPs r,Rcpo(i;r),j \\On,',
  fingerprint(base[5]!),
];
console.log('\nBASE full');
const bf = checkPath(34, basePath.map(ensure), true);
console.log(bf < 0 ? 'BASE CLEAR' : 'BASE stuck ' + bf);
