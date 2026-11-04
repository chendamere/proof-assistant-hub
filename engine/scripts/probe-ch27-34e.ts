import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

console.log('2->3 fixed');
const p23 = [
  fingerprint(then[2]!),
  ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  fingerprint(then[3]!),
];
checkPath(34, p23.map(ensure), true, hyp);

console.log('\n6->7 fixed');
const p67 = [
  fingerprint(then[6]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  fingerprint(then[7]!),
];
checkPath(34, p67.map(ensure), true, hyp);

// 12->13 big reverse - similar to thm27 reverse + reorder
console.log('\n12->13');
console.log('L', fingerprint(then[12]!));
console.log('R', fingerprint(then[13]!));
// L: i nPu, j nPs, Cpo, r On, i On, In Pn, IsCpo, j nPs, Rcpo, j On
// R: In Ps, IsCpo, j nPs, i nPu, Cpo, r On, j nPs, i On, Rcpo, j On
const p1213 = [
  fingerprint(then[12]!),
  // reverse nsiin
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  // need to get to: In, IsCpo, j nPs, i nPu, Cpo, r On, j nPs, i On, Rcpo, j On
  // currently one j nPs near front; need second j nPs before i On, and In to front, nPu after IsCpo
];
checkPath(34, p1213.map(ensure), true, hyp);

// probe remaining from last
const last = p1213[p1213.length - 1]!;
const tests: [string, string][] = [
  [
    last,
    ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ],
  [
    last,
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,Rcpo(i;r),j \\On,',
  ],
  [
    last,
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,j \\nPs r,Rcpo(i;r),j \\On,',
  ],
];
console.log('\nfrom mid');
for (const [a, b] of tests) console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), fingerprint(b).slice(0, 90));

// 15->16 reverse of 0->1
console.log('\n15->16');
const p1516 = [
  fingerprint(then[15]!),
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  fingerprint(then[16]!),
];
checkPath(34, p1516.map(ensure), true, hyp);
