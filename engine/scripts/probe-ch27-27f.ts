import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(27);

const tests: [string, string, string][] = [
  ['IsCpo past In', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),'],
  ['IsCpo past nPu w In after', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),', ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),'],
  ['In to front after', ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),'],
  ['In past IsCpo+nPu', ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),', ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),'],
  ['IsCpo past In first from then0', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),'],
  // rcpo-13: IsCpo, In Ps i => In Ps i, IsCpo
  ['rcpo-13', ',IsCpo(i;r),\\In \\Ps i,', ',\\In \\Ps i,IsCpo(i;r),'],
  ['rcpo-13 reverse', ',\\In \\Ps i,IsCpo(i;r),', ',IsCpo(i;r),\\In \\Ps i,'],
  // with nPu
  ['In past IsCpo with nPu Rcpo', ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),', ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),'],
];

for (const [label, a, b] of tests) {
  console.log((just(27, a, b, hyp) ?? 'FAIL').padEnd(42), label);
}

// Candidate path for then 0->1
const path = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
];
console.log('\npath A');
checkPath(27, path.map(ensure), true, hyp);

// After getting then[1], check rest of official then with gradual bubbles if needed
const then = stepsFor(27, 'then');
console.log('\nofficial then hops from 1');
for (let i = 1; i < then.length - 1; i++) {
  const j = just(27, then[i]!, then[i + 1]!, hyp);
  console.log(i + '->' + (i + 1), j ?? 'FAIL', fingerprint(then[i]!), '=>', fingerprint(then[i + 1]!));
}
