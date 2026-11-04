import { checkPath, hypFor, just } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const path = [
  // line 438
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  // reorder
  ',IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  // create-next-prev
  ',i \\On,i \\Op,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\nPu,i \\On,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\nPu,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\Op,i \\On,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\On,i \\Op,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  // hyp
  ',i \\On,i \\Op,i \\nPu,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\On,i \\nPu,i \\Op,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\On,i \\nPu,\\In \\Pn i,i \\Op,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\On,\\In \\Pn i,i \\nPu,i \\Op,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,i \\On,i \\nPu,i \\Op,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,i \\On,i \\Op,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  // drop Op On
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];
const failAt = checkPath(T, path, true, hyp);
console.log('failAt', failAt);

// How does drop Op On work?
console.log(
  'drop',
  just(
    T,
    ',\\In \\Ps i,i \\On,i \\Op,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
