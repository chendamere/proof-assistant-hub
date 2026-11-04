import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(27);

// Fix 0->1
const mids01 = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', // then0
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),', // then1
];
console.log('mids01');
checkPath(27, mids01.map(ensure), true, hyp);

// Fix 4->5: In Ps past r On,i On then Ps->Pn
const a4 = ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),';
const b5 = ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,Rcpo(i;r),';
const cands45 = [
  [a4, ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),'],
  [a4, ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Ps i,Rcpo(i;r),'],
  [',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Ps i,Rcpo(i;r),', b5],
  [a4, ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Pn i,r \\On,i \\On,Rcpo(i;r),'],
  [',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Pn i,r \\On,i \\On,Rcpo(i;r),', b5],
];
console.log('\n4->5 probes');
for (const [a, b] of cands45) {
  console.log((just(27, a, b, hyp) ?? 'FAIL').padEnd(42), fingerprint(b));
}

const mids45 = [
  a4,
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Ps i,Rcpo(i;r),',
  b5,
];
console.log('\nmids45');
checkPath(27, mids45.map(ensure), true, hyp);

// Fix 6->7
const a6 = ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,Rcpo(i;r),';
const b7 = ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),';
const cands67 = [
  [a6, ',i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,Rcpo(i;r),'],
  [',i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,Rcpo(i;r),', b7],
  [a6, ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,Rcpo(i;r),'],
];
console.log('\n6->7 probes');
for (const [a, b] of cands67) {
  console.log((just(27, a, b, hyp) ?? 'FAIL').padEnd(42), fingerprint(b));
}
