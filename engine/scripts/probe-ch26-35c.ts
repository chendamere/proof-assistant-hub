import { just, ensure, checkPath, fingerprint, hypFor, stepsFor } from './ch26-lab';

const hyp = hypFor(35);
const then = stepsFor(35, 'then');

// List only FAIL indices quickly by checking with early exit verbosity off
let fails: number[] = [];
for (let i = 0; i < then.length - 1; i++) {
  const j = just(35, then[i]!, then[i + 1]!, hyp);
  if (!j) fails.push(i);
}
console.log('fails', fails.join(','));
for (const i of fails) {
  console.log('\n', i);
  console.log('L', fingerprint(then[i]!));
  console.log('R', fingerprint(then[i + 1]!));
}

// Probe Bb push of j nPc r
const L =
  ',\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\Pu,Cpo(r),}{,i \\On,j \\On,Rc(i;j),Cpo(r),},';
const R =
  ',\\In \\Ps i,i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\nPc r,j \\Pu,Cpo(r),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},';

console.log('\ndirect', just(35, L, R, hyp) ?? 'FAIL');

// mid: move j nPc next to Bb
const mids = [
  ',\\In \\Ps i,i \\nPc r,i \\nPu,j \\nPc r,\\Bb{j \\Pu}{,j \\Pu,Cpo(r),}{,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  // push into both
  ',\\In \\Ps i,i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\nPc r,j \\Pu,Cpo(r),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},',
];
console.log('path');
checkPath(35, [L, ...mids].map(ensure), true, hyp);
