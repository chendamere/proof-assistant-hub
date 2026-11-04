import { just, hypFor, checkPath, fingerprint as fp } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

// Op/On path adapted from lines 683-698 for p2 atoms
const path = [
  // from line 438 equivalent (after bubbling to this form)
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  // first get to then-start-like order
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  // add On, Op
  ',i \\On,i \\Op,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\nPu,i \\On,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\On,i \\Op,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  // hyp swap
  ',i \\On,i \\Op,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\On,i \\nPu,i \\Op,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\On,i \\nPu,\\In \\Pn i,i \\Op,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\On,\\In \\Pn i,i \\nPu,i \\Op,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,i \\On,i \\nPu,i \\Op,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,i \\On,i \\Op,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];

console.log('--- Op/On path ---');
checkPath(T, path, true, hyp);

// Also check hop from actual step before unfold (438 in TeX) through reorder to path[1]
const pre = [
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
];
console.log('--- reorder to nPu first ---');
checkPath(T, pre, true, hyp);

// What rule adds On,Op?
console.log('add OnOp', just(T, pre[pre.length - 1]!, path[2]!, hyp) ?? 'FAIL');
console.log(
  'add On only',
  just(
    T,
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    hyp
  ) ?? 'FAIL'
);
console.log(
  'add Op On',
  just(
    T,
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\On,i \\Op,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    hyp
  ) ?? 'FAIL'
);
