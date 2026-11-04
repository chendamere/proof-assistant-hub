import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(27);

// Alternate 4 -> 7 via In Ps
const path47 = [
  ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),', // then4
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,Rcpo(i;r),', // rcpo-8
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),', // rcpo-13
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),', // rcpo-12
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),', // nsiin-35 = then7
];
console.log('path 4->7 alt');
checkPath(27, path47.map(ensure), true, hyp);

// Also probe 8->9 and 10->11
const then = stepsFor(27, 'then');
console.log('\nthen8', fingerprint(then[8]!));
console.log('then9', fingerprint(then[9]!));
console.log('then10', fingerprint(then[10]!));
console.log('then11', fingerprint(then[11]!));

// 8->9 is reverse of earlier reordering + hyp result staying
const a8 = then[8]!;
const b9 = then[9]!;
console.log('\n8->9 direct', just(27, a8, b9, hyp) ?? 'FAIL');

// Try reverse of path47 + fold
const path89 = [
  fingerprint(a8),
  // reverse nsiin? get In Ps back, move things
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  // need to get to then9: In Ps, IsCpo, i nPu, Cpo, r On, i On, Rcpo, i Pu, r Pu
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  fingerprint(b9),
];
console.log('\npath89 attempt');
checkPath(27, path89.map(ensure), true, hyp);
