import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(69);
const hop = (a: string, b: string) => just(69, a, b, hyp);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

show(
  'hyp On between',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\On, i \\Os, &Tm(r),',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\On, i \\Os, &Tm(r),'
);
show(
  'hyp On after Os',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\Os, i \\On, &Tm(r),',
  ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Os, i \\On, &Tm(r),'
);
show(
  'Os past Rcpo',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os,',
  ',IsCpo(i;r), i \\Os, Rcpo(i;r),'
);
show(
  'Os past On',
  ',i \\On, Rcpo(i;r), i \\Os,',
  ',i \\On, i \\Os, Rcpo(i;r),'
);
show(
  'absorb bare',
  ',i \\On, i \\Os,',
  ',i \\Os,'
);
show(
  'Rcpo past Os right',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),',
  ',IsCpo(i;r), i \\Os, Rcpo(i;r), &Tm(r),'
);

// After rev with On left: move Os left to On (past Rcpo, IsCpo, nPu)
show(
  'Os past Rcpo left',
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\On, Rcpo(i;r), i \\Os, &Tm(r),',
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\On, i \\Os, Rcpo(i;r), &Tm(r),'
);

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

console.log('\n-- path --');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, i \\Os, &Tm(r),', 'release');
step(',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), i \\Os, &Tm(r),', 'On/IsCpo');
step(',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),', 'nsiin');
// Keep On near: move On right past In? currently i On, In Pn. For hyp need In, IsCpo contiguous — On before In is OK
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),', 'On/nPu');
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'hyp');
step(',i \\On, \\In \\Pn i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'nPu/In');
step(',\\In \\Ps i, i \\On, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'rev');
// Move Os left to On
step(',\\In \\Ps i, i \\On, i \\nPu, IsCpo(i;r), i \\Os, Rcpo(i;r), &Tm(r),', 'Os/Rcpo');
step(',\\In \\Ps i, i \\On, i \\nPu, i \\Os, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'Os/IsCpo');
step(',\\In \\Ps i, i \\On, i \\Os, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'Os/nPu');
step(',\\In \\Ps i, i \\Os, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'absorb');
// Reorder: nPu front, IsCpo before Rcpo already, Os after Rcpo
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'Os past nPu to after?');
