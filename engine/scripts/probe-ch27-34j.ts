import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

const diags: [string, string, string][] = [
  [
    'jnPs In IsCpo nPu',
    ',j \\nPs r,\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    ',j \\nPs r,\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  ],
  [
    'jnPs IsCpo nPu',
    ',j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    ',j \\nPs r,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  ],
  [
    'In IsCpo nPu',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  ],
  [
    'jnPs nPu IsCpo to nPu jnPs IsCpo',
    ',j \\nPs r,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,IsCpo(i;r),Rcpo(i;r),',
  ],
];
for (const [l, a, b] of diags) console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), l);

const p = [
  fingerprint(then[5]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),j \\nPs r,\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // In past IsCpo
  ',j \\nPs r,\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // IsCpo past nPu
  ',j \\nPs r,\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // In past nPu
  ',j \\nPs r,i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // nPu past j nPs to front
  ',i \\nPu,j \\nPs r,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // In past IsCpo for then7 shape
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  fingerprint(then[7]!),
];
console.log('\npath');
checkPath(34, p.map(ensure), true, hyp);
