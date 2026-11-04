import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

function split(expr: string): string[] {
  const items: string[] = [];
  let depth = 0,
    start = 0;
  const s = ensure(expr);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (s: string) => s.replace(/\s+/g, '');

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

step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),', 'm1');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),', 'm2');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),', 'm3');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'm4');
step(',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'm5');
step(
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  'exp'
);

// move i On left to after In Ps
for (const next of [
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
]) {
  step(next, 'OnL');
}
step(',i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),', 'nsiin');

// move i On right to after r On (before Rcpo)
for (const next of [
  ',\\In \\Pn i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
]) {
  step(next, 'OnR');
}

// contract
step(',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', 'contract');

// move i nPu left before In Pn for hyp context (optional) — get IsCpo, Fam, Rcpo contiguous with In Pn
step(',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', 'nPu mid'); // maybe not needed
// actually Fam must stay between IsCpo and Rcpo. Move nPu left past Fam? that breaks. Move nPu left past IsCpo and In:
step(',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'nPu2');
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'nPu3');

// hyp
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'hyp');

// convert back In Pn → In Ps via reverse nsiin (need On)
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On,', 'add On?');
