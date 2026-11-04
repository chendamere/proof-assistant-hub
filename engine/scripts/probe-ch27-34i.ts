import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

const diags: [string, string, string][] = [
  ['nPu after', ',IsCpo(i;r),j \\nPs r,i \\nPu,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  ['nPu between', ',IsCpo(i;r),i \\nPu,j \\nPs r,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  ['no nPu', ',IsCpo(i;r),j \\nPs r,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),Rcpo(i;r),'],
  [
    'nPu far right',
    ',IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,i \\nPu,Rcpo(i;r),',
    ',j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  ],
];
for (const [l, a, b] of diags) console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), l);

// Path: bubble nPu right past IsCpo/jnPs, swap, bubble back left to front
console.log('\n5->7 park nPu');
const p = [
  fingerprint(then[5]!),
  // IsCpo past In
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // nPu past IsCpo
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // nPu past In
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // nPu past j nPs
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // In past j nPs? or swap IsCpo jnPs with In between
  ',IsCpo(i;r),j \\nPs r,\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // NOW swap IsCpo jnPs (nPu after)
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // bubble nPu left to front: past In, IsCpo, j nPs
  ',j \\nPs r,IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // add second j nPs before j On
  fingerprint(then[7]!),
];
checkPath(34, p.map(ensure), true, hyp);
