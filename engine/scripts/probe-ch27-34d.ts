import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

// Known good 0->1
const p01 = [
  fingerprint(then[0]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,i \\nPu,Rcpo(i;r),',
  fingerprint(then[1]!),
];
console.log('0->1');
checkPath(34, p01.map(ensure), true, hyp);

// 2->3: reverse of bubbling nPu left past j On, j nPs, IsCpo, In
// L: In, IsCpo, j nPs, j On, i nPu, Cpo, r On, i On, Rcpo
// R: i nPu, In, IsCpo, j nPs, j On, Cpo, r On, i On, Rcpo
console.log('\n2->3 reverse bubble nPu left');
const p23 = [
  fingerprint(then[2]!),
  ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),j \\nPs r,j \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
];
checkPath(34, p23.map(ensure), true, hyp);

// 6->7: complex - has dup j nPs
// L: i nPu, In, IsCpo, j nPs, Cpo, r On, j nPs, i On, j On, Rcpo
// R: i nPu, j nPs, IsCpo, In, Cpo, r On, i On, j nPs, j On, Rcpo
console.log('\n6->7 probes');
const tests67: [string, string][] = [
  // move first j nPs left past IsCpo, In?
  [
    fingerprint(then[6]!),
    ',i \\nPu,\\In \\Ps i,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  ],
  [
    ',i \\nPu,\\In \\Ps i,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  ],
  [
    ',i \\nPu,j \\nPs r,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  ],
  // then need i On before second j nPs: move i On left past second j nPs
  [
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ],
];
for (const [a, b] of tests67) {
  console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), fingerprint(b).slice(0, 80));
}

// 8->9 nsiin style like thm27
console.log('\n8->9');
const p89 = [
  fingerprint(then[8]!),
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,j \\nPs r,j \\On,Rcpo(i;r),',
];
checkPath(34, p89.map(ensure), true, hyp);

// 10->11 IsCpo past i On and In Pn - use In Ps route like thm27
console.log('\n10->11 alt via In Ps');
// Actually then10 already has In Pn. Convert back?
const p1011 = [
  fingerprint(then[10]!),
  // IsCpo past i On
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,j \\nPs r,j \\On,Rcpo(i;r),',
  // need IsCpo past In Pn - may fail; try convert In Pn to Ps with On
];
checkPath(34, p1011.map(ensure), true, hyp);

console.log(
  'IsCpo past In Pn',
  just(
    34,
    ',i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,j \\nPs r,j \\On,Rcpo(i;r),',
    fingerprint(then[11]!),
    hyp
  ) ?? 'FAIL'
);

// convert In Pn back, move IsCpo past In Ps, then nsiin again
const p1011b = [
  fingerprint(then[10]!),
  // reverse nsiin: i On, In Pn -> In Ps, i On  but IsCpo is between them
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),j \\nPs r,j \\On,Rcpo(i;r),',
];
console.log('\n10->11 via Ps');
checkPath(34, p1011b.map(ensure), true, hyp);
