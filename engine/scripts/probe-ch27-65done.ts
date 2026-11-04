import { just, hypFor, fingerprint as fp } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

console.log('IsCpo past InPn', hop(',\\In \\Pn i, IsCpo(i;r),', ',IsCpo(i;r), \\In \\Pn i,'));
console.log(
  'IsCpo past InPn with rest',
  hop(
    ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
    ',IsCpo(i;r), \\In \\Pn i, i \\nPu, &Fam(r), Rcpo(i;r),'
  )
);
console.log(
  'InPn past nPu',
  hop(
    ',IsCpo(i;r), \\In \\Pn i, i \\nPu, &Fam(r), Rcpo(i;r),',
    ',IsCpo(i;r), i \\nPu, \\In \\Pn i, &Fam(r), Rcpo(i;r),'
  )
);
console.log(
  'IsCpo/nPu no In between',
  hop(
    ',IsCpo(i;r), i \\nPu, \\In \\Pn i, &Fam(r), Rcpo(i;r),',
    ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),'
  )
);
console.log(
  'reorder to hyp form',
  hop(
    ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),',
    ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
  )
);
console.log(
  'hyp',
  hop(
    ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
  )
);

// Complete path
const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'];
function step(next: string, label: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(path[path.length - 1]!));
    console.log(' R', fp(next));
    throw new Error(label);
  }
  path.push(fp(next));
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
step(',IsCpo(i;r), \\In \\Pn i, i \\nPu, &Fam(r), Rcpo(i;r),', 'IsCpo/InPn');
step(',IsCpo(i;r), i \\nPu, \\In \\Pn i, &Fam(r), Rcpo(i;r),', 'InPn/nPu');
step(',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),', 'nPu/IsCpo');
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'InPn/IsCpo');
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'hyp');

// Back to In Ps: need On for reverse nsiin
step(
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,',
  're-exp'
);
// Move i On next to In Pn for reverse nsiin: i On, In Pn → In Ps, i On is reverse... 
// next-order-35 reverse: i On, In Pn ↔ In Ps, i On
for (const n of [
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), i \\On, r \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Pn i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
])
  step(n, 'On2');
step(
  ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  'rev-nsiin'
);
// Contract Cpo block - need i On with Cpo,r On,nPu,Rcpo. i On is after In Ps.
for (const n of [
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), i \\On, r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,',
])
  step(n, 'On3');
// For contract: need i nPu, Cpo, r On, i On, Rcpo contiguous. Fam is between Rcpo and Cpo.
step(
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), &Fam(r),',
  'gather?'
);
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'contract2');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'done'); // same

console.log('PATH LEN', path.length);
fs.writeFileSync('out/ch27-65-then-path.json', JSON.stringify(path, null, 2));
console.log('wrote out/ch27-65-then-path.json');
