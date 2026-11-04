import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

const path: string[] = [',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'];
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

const tryHop = (next: string, label: string) => {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL', fp(next).slice(0, 80));
  if (j) path.push(fp(next));
  return !!j;
};

// After hyp: create On+Op, bubble On to In Pn, reverse nsiin, clean up
step(',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, i \\Op,', 'create');

// Bubble i On left toward In Pn
for (const n of [
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), i \\Op,',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), i \\Op,',
  ',i \\nPu, \\In \\Pn i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,',
  ',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,',
]) {
  if (!tryHop(n, 'OnL')) break;
}

// Need i On immediately before In Pn for rev nsiin: currently may be i nPu, i On, In Pn, ...
// rev: i On, In Pn → In Ps, i On  OR  In Pn with On after via nsiin-35 direction
console.log('\n-- try rev nsiin variants --');
const cur = path[path.length - 1]!;
for (const n of [
  ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,',
  ',i \\nPu, i \\On, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,',
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), i \\Op,',
]) {
  console.log('rev?', hop(cur, n) ?? 'FAIL', fp(n).slice(0, 70));
}

// Also try: get On right after In Pn then use nsiin forward? 
// nsiin-35: In Ps + i On ↔ i On + In Pn
// reverse means: i On + In Pn → In Ps + i On
console.log('bare rev', hop(',i \\On, \\In \\Pn i,', ',\\In \\Ps i, i \\On,'));
console.log('bare fwd', hop(',\\In \\Ps i, i \\On,', ',i \\On, \\In \\Pn i,'));

// Alternative: expand path — get Rcpo next to nPu via moving In/IsCpo right past Fam?
console.log('\n-- reorder for expand --');
const L = ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),';
console.log('IsCpo past Fam', hop(L, ',i \\nPu, \\In \\Pn i, Rcpo(i;r), &Fam(r), IsCpo(i;r),'));
console.log('Rcpo past Fam', hop(L, ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),')); // identity reverse of hyp
console.log(
  'In past IsCpo right',
  hop(L, ',i \\nPu, IsCpo(i;r), \\In \\Pn i, Rcpo(i;r), &Fam(r),')
);
console.log(
  'In past Rcpo right from mid',
  hop(
    ',i \\nPu, IsCpo(i;r), \\In \\Pn i, Rcpo(i;r), &Fam(r),',
    ',i \\nPu, IsCpo(i;r), Rcpo(i;r), \\In \\Pn i, &Fam(r),'
  )
);
console.log(
  'In past Fam',
  hop(
    ',i \\nPu, IsCpo(i;r), Rcpo(i;r), \\In \\Pn i, &Fam(r),',
    ',i \\nPu, IsCpo(i;r), Rcpo(i;r), &Fam(r), \\In \\Pn i,'
  )
);

// From L: move Fam left past Rcpo (undo hyp) - not useful
// Move IsCpo+In together right past Rcpo?
console.log(
  'big In+IsCpo past Rcpo',
  hop(L, ',i \\nPu, Rcpo(i;r), \\In \\Pn i, IsCpo(i;r), &Fam(r),')
);
console.log(
  'IsCpo past Rcpo then In',
  hop(
    ',i \\nPu, \\In \\Pn i, Rcpo(i;r), IsCpo(i;r), &Fam(r),',
    ',i \\nPu, \\In \\Pn i, Rcpo(i;r), &Fam(r), IsCpo(i;r),'
  )
);

// Park Fam elsewhere, then move In past Rcpo?
console.log(
  'Fam left past Rcpo undo',
  hop(L, ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),')
);
console.log(
  'from undo: In past IsCpo',
  hop(
    ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),'
  )
);
console.log(
  'then In past Fam',
  hop(
    ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),',
    ',i \\nPu, IsCpo(i;r), &Fam(r), \\In \\Pn i, Rcpo(i;r),'
  )
);
console.log(
  'then In past Rcpo?',
  hop(
    ',i \\nPu, IsCpo(i;r), &Fam(r), \\In \\Pn i, Rcpo(i;r),',
    ',i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r), \\In \\Pn i,'
  )
);
console.log(
  'nPu next Rcpo via IsCpo past Fam+In?',
  hop(
    ',i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r), \\In \\Pn i,',
    ',i \\nPu, &Fam(r), IsCpo(i;r), Rcpo(i;r), \\In \\Pn i,'
  )
);
