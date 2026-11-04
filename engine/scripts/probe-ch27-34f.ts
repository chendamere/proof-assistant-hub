import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);

console.log(
  'IsCpo jnPs swap',
  just(34, ',IsCpo(i;r),j \\nPs r,', ',j \\nPs r,IsCpo(i;r),') ?? 'FAIL'
);
console.log(
  'with Rcpo',
  just(34, ',IsCpo(i;r),j \\nPs r,Rcpo(i;r),', ',j \\nPs r,IsCpo(i;r),Rcpo(i;r),') ?? 'FAIL'
);
console.log(
  'full mid',
  just(
    34,
    ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);

// Maybe move In past j nPs first so IsCpo,In,j nPs then use rcpo-13 reverse differently
console.log('\n6->7 alt');
const p67 = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  // move In past IsCpo? already tried IsCpo past In
  // bubble first j nPs left past IsCpo using In on the other side - move In right past j nPs first
  ',i \\nPu,\\In \\Ps i,j \\nPs r,IsCpo(i;r),Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
];
console.log('jnPs past IsCpo with In before', just(34, p67[0]!, p67[1]!, hyp) ?? 'FAIL');

// duplicate path: move second j nPs / i On first to match then7 shape on the right, then reorder left
const p67b = [
  fingerprint(stepsFor(34, 'then')[6]!),
  // first get i On past second j nPs? they're already j nPs, i On, j On
  // move IsCpo past In: 
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  // move In past j nPs (to park In after first j nPs cluster)
  ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
  // now swap IsCpo with j nPs - same FAIL?
];
console.log('\npath67b');
checkPath(34, p67b.map(ensure), true, hyp);
console.log(
  'swap after',
  just(
    34,
    p67b[2]!,
    ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,j \\nPs r,i \\On,j \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
// move i On left past second j nPs first from start
console.log(
  'i On past jnPs from start',
  just(
    34,
    fingerprint(stepsFor(34, 'then')[6]!),
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);

const p67c = [
  fingerprint(stepsFor(34, 'then')[6]!),
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),j \\nPs r,Cpo(r),r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\nPs r,j \\On,Rcpo(i;r),',
];
console.log('\n67c');
checkPath(34, p67c.map(ensure), true, hyp);

// 15->16 - need j On at end. then15 has j On at end already.
console.log('\n15->16 variants');
const then = stepsFor(34, 'then');
const tests1516: [string, string][] = [
  [fingerprint(then[15]!), ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Rcpo(i;r),j \\On,'],
  [fingerprint(then[15]!), ',\\In \\Ps i,i \\nPu,IsCpo(i;r),j \\nPs r,Rcpo(i;r),j \\On,'],
  [fingerprint(then[15]!), ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,'],
  [
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
  ],
  [
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Rcpo(i;r),j \\On,',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  ],
  [
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
  ],
  [
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Rcpo(i;r),j \\On,',
    fingerprint(then[16]!),
  ],
];
for (const [a, b] of tests1516) {
  console.log((just(34, a, b, hyp) ?? 'FAIL').padEnd(42), fingerprint(b));
}
