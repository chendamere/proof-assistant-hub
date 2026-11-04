import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');
for (let i = 0; i < then.length - 1; i++) {
  const j = just(34, then[i]!, then[i + 1]!, hyp);
  console.log(String(i) + '->' + (i + 1), (j ?? 'FAIL').padEnd(42), fingerprint(then[i]!).slice(0, 75));
}

// Skip-dup path: then5 -> then14
console.log('\n5->14 skip dup');
const p = [
  fingerprint(then[5]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // j On past Rcpo
  fingerprint(then[14]!),
];
checkPath(34, p.map(ensure), true, hyp);

console.log(
  'jOn past Rcpo',
  just(
    34,
    ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
    fingerprint(then[14]!),
    hyp
  ) ?? 'FAIL'
);
console.log(
  'jOn past Rcpo bare',
  just(34, ',j \\On,Rcpo(i;r),', ',Rcpo(i;r),j \\On,') ?? 'FAIL'
);
console.log(
  'with context',
  just(
    34,
    ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),j \\On,',
    hyp
  ) ?? 'FAIL'
);
