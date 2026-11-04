import { just, hypFor, fingerprint as fp } from './ch27-lab';
import { theorems } from '../../src/data/theorems';

const hyp = hypFor(65);
const show = (a: string, b: string) => console.log(just(65, a, b, hyp) ?? 'FAIL', '\n ', fp(a), '\n ', fp(b));

// Fam / IsCpo rules
for (const t of theorems) {
  if (!t.leftSide.includes('&Fam') || !t.leftSide.includes('IsCpo')) continue;
  console.log(t.id, t.leftSide, '=>', t.rightSide);
}

console.log('---');
// From In Pn, IsCpo, Fam, i nPu, Rcpo — move Fam to end past Rcpo via stepwise
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),'
);
// Now rcpo-10
show(
  ',\\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r),',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\nPu, &Fam(r),'
);
// Want Fam between IsCpo and Rcpo — move Fam left
show(
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\nPu, &Fam(r),',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,'
);

// Reverse: from IsCpo, Rcpo, Fam get to IsCpo, Fam, Rcpo then we already have goal of thm!
show(
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
);
