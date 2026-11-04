import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

const start = ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),';

// Create On without expand — park left of In
show('create at end', start, ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\On, i \\Op,');
show(
  'create at front',
  start,
  ',i \\On, i \\Op, i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
);
show(
  'create after nPu',
  start,
  ',i \\nPu, i \\On, i \\Op, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
);
show(
  'create after In',
  start,
  ',i \\nPu, \\In \\Ps i, i \\On, i \\Op, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
);

// From create at end — can we move Rcpo/Fam right past On to leave On left of them?
show(
  'Rcpo past On',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\On, i \\Op,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, Rcpo(i;r), i \\Op,'
);
show(
  'Fam past On with Rcpo end',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, Rcpo(i;r), i \\Op,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), Rcpo(i;r), i \\Op,'
);

// Expand FIRST then create On left of Cpo block?
console.log('\n-- expand then create --');
const exp = ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),';
show('create after Rcpo', exp, exp.replace(/,$/, ', i \\On, i \\Op,'));
show(
  'create between Fam and nPu',
  exp,
  ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, i \\Op, i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);

// Use expand's i On for nsiin, then BEFORE contract create a SECOND On parked left
console.log('\n-- dual On strategy --');
// After nsiin+OnR back: In Pn, IsCpo, Fam, nPu, Cpo, r On, i On, Rcpo
const mid = ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),';
show(
  'create 2nd On at left of In',
  mid,
  ',i \\On, i \\Op, \\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'create 2nd On after In',
  mid,
  ',\\In \\Pn i, i \\On, i \\Op, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),'
);
show(
  'create 2nd On at very end',
  mid,
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), i \\On, i \\Op,'
);

// After expand's On is at In for nsiin — can we leave a duplicate On to the left before using nsiin?
// Start expand path with create first at front
show(
  'start+create front via two steps?',
  start,
  ',i \\On, i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r), i \\Op,'
);

// Contract leaves i On outside: mid with extra On left of nPu block
// Suppose: In Pn, IsCpo, Fam, i On, i Op, nPu, Cpo, r On, i On, Rcpo
// Contract: In Pn, IsCpo, Fam, i On, i Op, nPu, Rcpo
show(
  'contract with parked On',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\On, i \\Op, i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
  ',\\In \\Pn i, IsCpo(i;r), &Fam(r), i \\On, i \\Op, i \\nPu, Rcpo(i;r),'
);

// Hyp with On between Fam and Rcpo? or On left of In?
show(
  'hyp with On left',
  ',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
  ',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
);
show(
  'hyp with On between IsCpo Fam',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, &Fam(r), Rcpo(i;r),',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r),'
);

// KEY: after hyp with On parked LEFT of In:
// i On, i Op, i nPu, In Pn, IsCpo, Rcpo, Fam
// Reverse nsiin: need i On immediately before In Pn
show(
  'parked: nPu past On',
  ',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',i \\On, i \\nPu, i \\Op, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
);
show(
  'rev with Op between',
  ',i \\On, i \\Op, \\In \\Pn i,',
  ',\\In \\Ps i, i \\On, i \\Op,'
);
show(
  'rev adjacent',
  ',i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',\\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r),'
);
show(
  'get On next to In: Op past nPu end',
  ',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),',
  ',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,'
);
