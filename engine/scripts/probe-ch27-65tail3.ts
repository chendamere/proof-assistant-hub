import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const show = (a: string, b: string) => console.log(just(65, a, b, hyp) ?? 'FAIL', '\n ', fp(a), '\n ', fp(b));

// From after contract: In Pn, IsCpo, Fam, i nPu, Rcpo
// Move Fam left past IsCpo temporarily, then nPu past Rcpo, then Fam back?

show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), i \\nPu, Rcpo(i;r),'
);
show(
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), i \\nPu, Rcpo(i;r),',
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), Rcpo(i;r), i \\nPu,'
);
show(
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), Rcpo(i;r), i \\nPu,',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,'
);
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\nPu,',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,'
);

// Or: move IsCpo right past Fam to get Fam at front
show(
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), i \\nPu, Rcpo(i;r),'
);

// function-cpo-15 with IsCpo context but Fam elsewhere
show(
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), i \\nPu, Rcpo(i;r),',
  ',\\In \\Pn i, &Fam(r), IsCpo(i;r), Rcpo(i;r), i \\nPu,'
);
show(
  ',IsCpo(i;r), i \\nPu, Rcpo(i;r),',
  ',IsCpo(i;r), Rcpo(i;r), i \\nPu,'
);
show(
  ',i \\nPu, Rcpo(i;r), &Fam(r),',
  ',Rcpo(i;r), i \\nPu, &Fam(r),'
);
show(
  ',i \\nPu, Rcpo(i;r), &Fam(r),',
  ',Rcpo(i;r), &Fam(r), i \\nPu,'
);
