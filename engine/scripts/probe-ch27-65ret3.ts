import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

// Bare adjacency tests for expand prep
show('InPn↔Rcpo', ',\\In \\Pn i, Rcpo(i;r),', ',Rcpo(i;r), \\In \\Pn i,');
show('InPs↔Rcpo', ',\\In \\Ps i, Rcpo(i;r),', ',Rcpo(i;r), \\In \\Ps i,');
show('nPu↔Rcpo expand', ',i \\nPu, Rcpo(i;r),', ',i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
show('Fam↔Rcpo hyp', ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),');
show('IsCpo↔InPn', ',IsCpo(i;r), \\In \\Pn i,', ',\\In \\Pn i, IsCpo(i;r),');
show('InPn↔IsCpo', ',\\In \\Pn i, IsCpo(i;r),', ',IsCpo(i;r), \\In \\Pn i,');
show('On↔Rcpo', ',i \\On, Rcpo(i;r),', ',Rcpo(i;r), i \\On,');
show('On↔IsCpo', ',i \\On, IsCpo(i;r),', ',IsCpo(i;r), i \\On,');
show('On↔Fam', ',i \\On, &Fam(r),', ',&Fam(r), i \\On,');
show('On↔nPu', ',i \\On, i \\nPu,', ',i \\nPu, i \\On,');
show('Op eliminate?', ',i \\On, i \\Op,', ',');
show('Op↔anything', ',i \\Op, &Fam(r),', ',&Fam(r), i \\Op,');

// Keep expand through hyp — can we get Fam next to Rcpo with Cpo block left of Fam?
console.log('\n-- keep-expand hyp path --');
const afterExp = ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),';
// Move nPu+Cpo+Ons left past Fam? Cpo past Fam blocked. Move Fam left first.
show(
  'Fam left past IsCpo',
  afterExp,
  ',\\In \\Ps i, &Fam(r), IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'Fam left past In',
  ',\\In \\Ps i, &Fam(r), IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',&Fam(r), \\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
// Now bubble nPu left past IsCpo, In — Fam at front
show(
  'nPu past IsCpo',
  ',&Fam(r), \\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',&Fam(r), \\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'nPu past In',
  ',&Fam(r), \\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',&Fam(r), i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'nPu past Fam',
  ',&Fam(r), i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',i \\nPu, &Fam(r), \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
// Cpo past IsCpo, In, Fam?
show(
  'Cpo past IsCpo',
  ',i \\nPu, &Fam(r), \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',i \\nPu, &Fam(r), \\In \\Ps i, Cpo(r), IsCpo(i;r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'Cpo past In',
  ',i \\nPu, &Fam(r), \\In \\Ps i, Cpo(r), IsCpo(i;r), r \\On, i \\On, Rcpo(i;r),',
  ',i \\nPu, &Fam(r), Cpo(r), \\In \\Ps i, IsCpo(i;r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'Cpo past Fam',
  ',i \\nPu, &Fam(r), Cpo(r), \\In \\Ps i, IsCpo(i;r), r \\On, i \\On, Rcpo(i;r),',
  ',i \\nPu, Cpo(r), &Fam(r), \\In \\Ps i, IsCpo(i;r), r \\On, i \\On, Rcpo(i;r),'
);

// Different approach: hyp with Cpo block BETWEEN? Does hyp require strict contiguity?
show(
  'hyp with Cpo between Fam Rcpo',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On,'
);
show(
  'hyp Fam past Cpo block+Rcpo',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), &Fam(r),'
);

// End then at In Pn after hyp — check if we can skip return
console.log('\n-- end at hyp with In Pn? --');
show(
  'drop nPu after hyp?',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
);
show(
  'nPu past all to end',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,'
);

// On past Rcpo with create path — park Op, move Fam?
console.log('\n-- On past Rcpo variants --');
show('On↔Rcpo+Fam', ',i \\On, Rcpo(i;r), &Fam(r),', ',Rcpo(i;r), i \\On, &Fam(r),');
show('On↔Rcpo after Fam', ',&Fam(r), i \\On, Rcpo(i;r),', ',&Fam(r), Rcpo(i;r), i \\On,');
show(
  'from create mid: Fam past Op',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), i \\Op,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, i \\Op, &Fam(r),'
);
show(
  'On past Rcpo with Op parked',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, i \\Op, &Fam(r),',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, Rcpo(i;r), i \\Op, &Fam(r),'
);
show(
  'Rcpo past On right',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), i \\Op,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), i \\Op,'
);
