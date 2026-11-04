import { just, hypFor, fingerprint as fp, dumpFails } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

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

// opening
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
step(',IsCpo(i;r), \\In \\Pn i, i \\nPu, &Fam(r), Rcpo(i;r),', 'IsCpo/In');
step(',IsCpo(i;r), i \\nPu, \\In \\Pn i, &Fam(r), Rcpo(i;r),', 'In/nPu');
// BIG hop that worked in done2:
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'park+order');
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'hyp');

// Return path: expand, reverse nsiin, contract, reorder to final
step(
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,',
  'reexp'
);
for (const n of [
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), i \\On, r \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Pn i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
])
  step(n, 'OnB');
step(
  ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  'revnsiin'
);
// Need contract: gather i nPu, Cpo, r On, i On, Rcpo. Fam is after Rcpo already - good!
for (const n of [
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, Cpo(r), r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), i \\On, r \\On,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,',
  // move Cpo,r On,i On left of Rcpo but Fam stays after Rcpo
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), Rcpo(i;r), &Fam(r), r \\On, i \\On,',
]) {
  const j = hop(path[path.length - 1]!, n);
  console.log('try', j ?? 'FAIL', fp(n).slice(0, 70));
  if (j) {
    path.push(fp(n));
  }
}

console.log('\ncurrent', path[path.length - 1]);
// Try direct contract from a good gather state
const gather = ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), &Fam(r),';
console.log('to gather', hop(path[path.length - 1]!, gather));
console.log('contract', hop(gather, ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'));

fs.writeFileSync('out/ch27-65-then-path.json', JSON.stringify(path, null, 2));
console.log('partial n=', path.length);
