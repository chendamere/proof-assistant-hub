import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

// After swap, park nPu far right, park IsCpo far right, bring nPu front, restore IsCpo
const p = [
  fingerprint(then[5]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),j \\nPs r,\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  // park nPu far right past Cpo cluster
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),i \\nPu,r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,i \\nPu,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  // move IsCpo right past In, Cpo, r On, i On, j On (to before nPu)
  ',j \\nPs r,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
  // nPu past IsCpo
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  // nPu left to front
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,i \\nPu,j \\On,IsCpo(i;r),Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,j \\On,IsCpo(i;r),Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),i \\nPu,r \\On,i \\On,j \\On,IsCpo(i;r),Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),Rcpo(i;r),',
  ',j \\nPs r,i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),Rcpo(i;r),',
  // IsCpo left to after j nPs (past j On, i On, r On, Cpo, In)
  ',i \\nPu,j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,\\In \\Ps i,Cpo(r),IsCpo(i;r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',i \\nPu,j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  fingerprint(then[7]!),
];
console.log('path n=', p.length);
checkPath(34, p.map(ensure), true, hyp);
