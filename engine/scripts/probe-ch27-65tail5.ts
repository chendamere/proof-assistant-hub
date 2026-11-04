import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const show = (a: string, b: string) => console.log(just(65, a, b, hyp) ?? 'FAIL', '\n ', fp(a), '\n ', fp(b));

// Move Fam before In Pn
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
  ',IsCpo(i;r), \\In \\Pn i, &Fam(r), i \\nPu, Rcpo(i;r),'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), i \\nPu, Rcpo(i;r),'
);
show(',\\In \\Pn i, &Fam(r),', ',&Fam(r), \\In \\Pn i,');
show(',&Fam(r), \\In \\Pn i,', ',\\In \\Pn i, &Fam(r),');
show(',&Fam(r), IsCpo(i;r),', ',IsCpo(i;r), &Fam(r),');
show(',IsCpo(i;r), &Fam(r),', ',&Fam(r), IsCpo(i;r),');

// Check assign rules for Fam + In
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (!t.id.includes('assign-operator-temp-space')) continue;
  if (!t.leftSide.includes('&Fam')) continue;
  if (t.leftSide.includes('\\In') || t.rightSide.includes('\\In') || t.leftSide.includes('IsCpo')) {
    console.log(t.id, t.leftSide, '=>', t.rightSide);
  }
}

// Critical: i nPu, Fam, Rcpo -> i nPu, Rcpo, Fam with more rules?
show(',i \\nPu, &Fam(r), Rcpo(i;r),', ',i \\nPu, Rcpo(i;r), &Fam(r),');
show(',i \\nPu, &Fam(r), R(i),', ',i \\nPu, R(i), &Fam(r),');
show(',&Fam(r), Rcpo(i;r),', ',Rcpo(i;r), &Fam(r),');

// Maybe use ~ sim form?
show(',i \\nPu, &Fam(r), Rcpo(i;r),', ',\\sim, i \\nPu, Rcpo(i;r), &Fam(r),');
