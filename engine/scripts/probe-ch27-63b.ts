import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

// 2->3: IsCpo past i0 Pu
console.log('IsCpo past i0Pu', just(63, ',i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),', ',IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),') ?? 'FAIL');
console.log(
  'with Ps',
  just(
    63,
    ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),'
  ) ?? 'FAIL'
);
console.log(
  'IsCpo past rPs first',
  just(
    63,
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),',
    ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),r \\Ps r_0,Rcpo(i_0;r_0),'
  ) ?? 'FAIL'
);
console.log(
  'then IsCpo past i0Pu',
  just(
    63,
    ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),r \\Ps r_0,Rcpo(i_0;r_0),',
    ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),'
  ) ?? 'FAIL'
);
console.log(
  'then rPs past i0Pu',
  just(
    63,
    ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),',
    fingerprint(base[3]!)
  ) ?? 'FAIL'
);

const p23 = [
  fingerprint(base[2]!),
  ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),r \\Ps r_0,Rcpo(i_0;r_0),',
  ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),',
  fingerprint(base[3]!),
];
console.log('\n23 path');
checkPath(63, p23.map(ensure), true);

// 3->4 mids
const p34 = [
  fingerprint(base[3]!),
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,',
  fingerprint(base[4]!),
];
console.log('\n34 path');
checkPath(63, p34.map(ensure), true);

// 5->6: need both Pu transfers - try via Pne or other
console.log('\n56 variants');
const a5 = fingerprint(base[5]!);
const tests: [string, string][] = [
  [a5, ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i_0 \\Pu,'],
  // after r transfer, try drop/add for i?
  [',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i_0 \\Pu,', ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i \\Pu,i_0 \\Pu,'],
  [',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r \\Pu,i \\Pu,i_0 \\Pu,', fingerprint(base[6]!)],
  // use i Ps to copy Pu: i Ps i0, i0 Pu => i Ps i0, i Pu?
  [',i \\Ps i_0,i_0 \\Pu,', ',i \\Ps i_0,i \\Pu,'],
  [',i \\Ps i_0,i_0 \\Pu,r \\Pu,', ',i \\Ps i_0,i \\Pu,r \\Pu,'],
  [',r \\Ps r_0,r_0 \\Pu,', ',r \\Ps r_0,r \\Pu,'],
];
for (const [a, b] of tests) console.log((just(63, a, b) ?? 'FAIL').padEnd(42), fingerprint(b));

// Search identical rules for i Ps i0, i0 Pu
import { theorems } from '../../src/data/theorems';
const hits = theorems.filter(
  (t) =>
    t.leftSide?.includes('i \\Ps i_0') &&
    t.leftSide?.includes('Pu') &&
    (t.rightSide?.includes('i \\Pu') || t.id.includes('isjj'))
);
console.log('\nrules');
for (const t of hits.slice(0, 15)) console.log(t.id, t.leftSide, '=>', t.rightSide);
