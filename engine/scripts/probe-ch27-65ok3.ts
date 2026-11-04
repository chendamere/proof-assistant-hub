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

step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),', 'm1');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),', 'm2');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),', 'm3');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'm4');
step(',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'm5');
step(
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  'exp'
);
for (const next of [
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
])
  step(next, 'OnL');
step(',i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),', 'nsiin');
for (const next of [
  ',\\In \\Pn i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
])
  step(next, 'OnR');
step(',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'contract');
step(',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'nPuFam');
step(',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'undo?'); // skip - try other way

// reset from after contract — rebuild path without nPuFam mistake
path.length = 0;
path.push(',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),');
step(',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,', 'nPu past Rcpo?');
