import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');
const base = stepsFor(34, 'base');

// 6->7 via then5 reorder + re-dup
console.log('6->7 via then5');
const p67 = [
  fingerprint(then[5]!), // one j nPs
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // re-add j nPs before j On
  fingerprint(then[7]!),
];
checkPath(34, p67.map(ensure), true, hyp);

// Can we go then6 -> then5 (drop)?
console.log(
  'drop dup',
  just(34, fingerprint(then[6]!), fingerprint(then[5]!), hyp) ?? 'FAIL'
);

// 12->13 continue from mid
console.log('\n12->13');
const p1213 = [
  fingerprint(then[12]!),
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,Rcpo(i;r),j \\On,',
];
checkPath(34, p1213.map(ensure), true, hyp);

// from here to then13: In, IsCpo, j nPs, i nPu, Cpo, r On, j nPs, i On, Rcpo, j On
const mid = p1213[p1213.length - 1]!;
console.log('\nfrom', fingerprint(mid));
// drop one j nPs to enable reorders?
console.log(
  'drop first jnPs',
  just(
    34,
    mid,
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,Rcpo(i;r),j \\On,',
    hyp
  ) ?? 'FAIL'
);
console.log(
  'drop second jnPs',
  just(
    34,
    mid,
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
    hyp
  ) ?? 'FAIL'
);

// With one j nPs (drop second), reorder to almost then13 then re-add
const p1213b = [
  mid,
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  // reorder like reverse 0->1 with Cpo cluster
  ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  // get IsCpo before nPu issues - use thm27 style
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
];
console.log('\n1213b');
checkPath(34, p1213b.map(ensure), true, hyp);

// better: IsCpo past nPu first while j nPs after
const p1213c = [
  mid,
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,', // drop 2nd
  ',IsCpo(i;r),i \\nPu,j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  // need j nPs after IsCpo: already have; need second j nPs before i On, and nPu after j nPs first copy
  // target: In, IsCpo, j nPs, i nPu, Cpo, r On, j nPs, i On, Rcpo, j On
  ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
  fingerprint(then[13]!), // add second j nPs
];
console.log('\n1213c');
checkPath(34, p1213c.map(ensure), true, hyp);

// 15->16
console.log('\n15->16');
const p1516 = [
  fingerprint(then[15]!),
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  fingerprint(then[16]!),
];
checkPath(34, p1516.map(ensure), true, hyp);
