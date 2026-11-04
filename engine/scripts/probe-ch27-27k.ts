import { hypFor, checkPath, ensure, fingerprint, stepsFor, dumpFails } from './ch27-lab';

const hyp = hypFor(27);
const then = stepsFor(27, 'then');

// Full repaired then path
const path = [
  // then0
  fingerprint(then[0]!),
  // mids 0->1
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),',
  fingerprint(then[1]!),
  // unfold
  fingerprint(then[2]!),
  // then2->3->4 official (worked)
  fingerprint(then[3]!),
  fingerprint(then[4]!),
  // alt 4->7
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),',
  fingerprint(then[7]!),
  // hyp
  fingerprint(then[8]!),
  // reverse alt toward then4-shape with Pu
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Ps i,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  // alt to then9: IsCpo past nPu, bubble In
  ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  fingerprint(then[9]!),
  // fold
  fingerprint(then[10]!),
  // reverse mids01 to then11
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),i \\Pu,r \\Pu,',
  fingerprint(then[11]!),
];

console.log('full then path n=', path.length);
const fail = checkPath(27, path.map(ensure), true, hyp);
console.log(fail < 0 ? 'ALL CLEAR' : 'stuck at ' + fail);

console.log('\nbase:');
dumpFails(27, 'base');
