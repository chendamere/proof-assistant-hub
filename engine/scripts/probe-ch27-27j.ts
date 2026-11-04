import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(27);
const then = stepsFor(27, 'then');

// From after reverse-to-then4-shape:
const s = ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,';
const t9 = fingerprint(then[9]!);

const tests: [string, string, string][] = [
  ['IsCpo past nPu', s, ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,'],
  [
    'In past Cpo left',
    s,
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ],
  [
    'In past IsCpo',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ],
  [
    'In past nPu',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ],
  [
    'IsCpo past nPu after In front',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
    t9,
  ],
  // alt: IsCpo past nPu first then bubble In
  [
    'after IsCpo past nPu, In past Cpo',
    ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ],
  [
    'In past nPu with IsCpo before',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ],
  [
    'In past IsCpo to front',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
    t9,
  ],
  // bubble In past r On first to pack Cpo r On i On for fold?
  [
    'In past rOn first',
    s,
    ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ],
];

for (const [label, a, b] of tests) {
  console.log((just(27, a, b, hyp) ?? 'FAIL').padEnd(42), label);
}

const path = [
  s,
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),i \\Pu,r \\Pu,',
  t9,
];
console.log('\npath to then9');
checkPath(27, path.map(ensure), true, hyp);

// then10 fold and then11
const path1011 = [
  t9,
  fingerprint(then[10]!),
  // reverse mids01
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),i \\Pu,r \\Pu,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),i \\Pu,r \\Pu,',
  fingerprint(then[11]!),
];
console.log('\npath 9->11');
checkPath(27, path1011.map(ensure), true, hyp);
