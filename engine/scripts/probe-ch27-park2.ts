import { just, hypFor, fingerprint as fp } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

const tests: [string, string, string][] = [
  ['bare IsCpo/nPu', ',IsCpo(i;r), i \\nPu,', ',i \\nPu, IsCpo(i;r),'],
  ['+Fam', ',IsCpo(i;r), i \\nPu, &Fam(r),', ',i \\nPu, IsCpo(i;r), &Fam(r),'],
  ['+Fam Rcpo', ',IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', ',i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'],
  ['+InPn', ',\\In \\Pn i, IsCpo(i;r), i \\nPu,', ',\\In \\Pn i, i \\nPu, IsCpo(i;r),'],
  ['+InPn Fam Rcpo', ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'],
  // After contract state path to hyp:
  ['A Fam/nPu', ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),'],
  ['B nPu/IsCpo', ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'],
  ['C nPu/InPn', ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'],
  ['D hyp', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'],
];
for (const [n, a, b] of tests) console.log(n, hop(a, b));

// Build COMPLETE path from start to end
console.log('\n=== FULL 65 then ===');
const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'];
function step(next: string, label: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(path[path.length - 1]!));
    console.log(' R', fp(next));
    throw new Error(label);
  }
  path.push(next);
}

step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),', '1');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),', '2');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),', '3');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', '4');
step(',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', '5');
step(
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  '6'
);
for (const n of [
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
])
  step(n, 'OnL');
step(',i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),', 'nsiin');
for (const n of [
  ',\\In \\Pn i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
])
  step(n, 'OnR');
step(',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'contract');
step(',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'Fam/nPu');

// B: nPu past IsCpo — try
if (hop(path[path.length - 1]!, ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),')) {
  step(',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'nPu/IsCpo');
} else {
  console.log('B failed, try without Fam in way - use rcpo-4 alone context');
  // Maybe need different approach: move IsCpo right past nPu is reverse - we have IsCpo, nPu and want nPu, IsCpo
  // rcpo-4 is IsCpo ~ IsCpo which allows reorder of IsCpo with things?
  console.log('detail', hop(',\\In \\Pn i, IsCpo(i;r), i \\nPu,', ',\\In \\Pn i, i \\nPu, IsCpo(i;r),'));
  console.log(
    'detail2',
    hop(
      ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r),',
      ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r),'
    )
  );
  console.log(
    'detail3',
    hop(
      ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r),',
      ',\\In \\Pn i, i \\nPu, IsCpo(i;r), Rcpo(i;r),'
    )
  );
}

step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'nPu/In');
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'hyp');

// Reverse nsiin to get back to In Ps, contract, finish
step(
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,',
  'exp2?'
);
