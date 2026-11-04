import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(69);
const hop = (a: string, b: string) => just(69, a, b, hyp);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

// How does step 6->7 add Rcpo?
show(
  'form Rcpo',
  ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),',
  ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'contract to Rcpo',
  ',i \\nPu, Cpo(r), r \\On, i \\On,',
  ',i \\nPu, Rcpo(i;r),'
);
show(
  'Cpo Ons to Rcpo bare',
  ',Cpo(r), r \\On, i \\On,',
  ',Rcpo(i;r),'
);
show(
  'with IsCpo',
  ',IsCpo(i;r), Cpo(r), r \\On, i \\On,',
  ',IsCpo(i;r), Rcpo(i;r),'
);
show(
  'release-next Os',
  ',i \\Os,',
  ',i \\On, i \\Os,'
);
show(
  'get Cpo from Tm via 67?',
  ',&Tm(r),',
  ',Cpo(r), &Tm(r),'
);
show(
  'thm 67?',
  ',&Tm(r),',
  ',Cpo(r), r \\On, &Tm(r),'
);

// Available: thm 67, 68 at pos before 69?
// Check introducing Cpo via known theorems
for (const id of [66, 67, 68]) {
  show(
    `via mid ${id}`,
    ',IsCpo(i;r), i \\Os, &Tm(r),',
    ',IsCpo(i;r), i \\Os, Cpo(r), &Tm(r),'
  );
}

// Path like 65: create On, nsiin, somehow get Cpo+Rcpo
console.log('\n-- build path --');
const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\Os, &Tm(r),'];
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

// release-next to get i On from Os
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, i \\Os, &Tm(r),', 'release');
// nsiin
step(',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), i \\Os, &Tm(r),', 'On past IsCpo?');
