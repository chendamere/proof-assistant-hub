import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

const start = fingerprint(then[5]!);
console.log('start', start);

const tests: [string, string, string][] = [
  ['IsCpo past In', start, ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),'],
  [
    'In past jnPs',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ],
  [
    'In past Cpo',
    ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\On,Rcpo(i;r),',
  ],
  [
    'In past rOn',
    ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\On,Rcpo(i;r),',
  ],
  [
    'then IsCpo jnPs',
    ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\On,Rcpo(i;r),',
  ],
  [
    'In past Cpo via rcpo15 from IsCpo In Cpo',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),j \\nPs r,r \\On,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,j \\nPs r,r \\On,i \\On,j \\On,Rcpo(i;r),',
  ],
];
for (const [label, a, b] of tests) {
  console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), label);
}

const p67 = [
  start,
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,j \\On,Rcpo(i;r),',
  // move In back next to IsCpo for then7: i nPu, j nPs, IsCpo, In, Cpo, r On, i On, j On, Rcpo
  ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // add second j nPs
  fingerprint(then[7]!),
];
console.log('\nfull 5->7');
checkPath(34, p67.map(ensure), true, hyp);

// Why does IsCpo jnPs fail with In adjacent after jnPs?
console.log('\ndiagnose');
const diags = [
  [',IsCpo(i;r),j \\nPs r,\\In \\Ps i,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),'],
  [',IsCpo(i;r),j \\nPs r,Cpo(r),Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),Cpo(r),Rcpo(i;r),'],
  [',i \\nPu,IsCpo(i;r),j \\nPs r,Rcpo(i;r),', ',i \\nPu,j \\nPs r,IsCpo(i;r),Rcpo(i;r),'],
  [',IsCpo(i;r),j \\nPs r,i \\On,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),i \\On,Rcpo(i;r),'],
  [',IsCpo(i;r),j \\nPs r,j \\On,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),j \\On,Rcpo(i;r),'],
  [
    ',i \\nPu,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ],
];
for (const [a, b] of diags) {
  console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), fingerprint(a));
}
