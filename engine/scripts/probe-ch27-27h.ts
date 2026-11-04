import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(27);

// 4->5 via nsiin-35 after bubbling In past r On
const mids45 = [
  ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,Rcpo(i;r),',
];
console.log('mids45 nsiin');
checkPath(27, mids45.map(ensure), true, hyp);

// 6->7
console.log('\n6->7 variants');
const tests = [
  ['IsCpo past In Pn', ',i \\On,IsCpo(i;r),\\In \\Pn i,Rcpo(i;r),', ',i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),'],
  ['IsCpo past In Pn bare', ',IsCpo(i;r),\\In \\Pn i,', ',\\In \\Pn i,IsCpo(i;r),'],
  ['In Pn past IsCpo', ',\\In \\Pn i,IsCpo(i;r),', ',IsCpo(i;r),\\In \\Pn i,'],
  [
    'after IsCpo past On',
    ',i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),',
  ],
  [
    'In Pn first then IsCpo',
    ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,Rcpo(i;r),',
  ],
  [
    'then IsCpo past In Pn',
    ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),\\In \\Pn i,i \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,Rcpo(i;r),',
  ],
  [
    'then IsCpo past On? wait move On left',
    ',i \\nPu,Cpo(r),r \\On,\\In \\Pn i,IsCpo(i;r),i \\On,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),',
  ],
  [
    'rcpo-12 IsCpo past On with In Pn after',
    ',i \\nPu,Cpo(r),r \\On,IsCpo(i;r),i \\On,\\In \\Pn i,Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(i;r),\\In \\Pn i,Rcpo(i;r),',
  ],
];
for (const [label, a, b] of tests) {
  console.log((just(27, a, b, hyp) ?? 'FAIL').padEnd(42), label);
}

// Look for any IsCpo + In Pn rules available
import { theorems } from '../../src/data/theorems';
const hits = theorems.filter(
  (t) =>
    t.id.startsWith('recursive-function-rcpo') &&
    ((t.leftSide?.includes('IsCpo') && t.leftSide?.includes('\\In')) ||
      (t.rightSide?.includes('IsCpo') && t.rightSide?.includes('\\In')))
);
console.log('\nIsCpo+In rules');
for (const t of hits.slice(0, 30)) {
  console.log(t.id, t.leftSide, '=>', t.rightSide);
}
