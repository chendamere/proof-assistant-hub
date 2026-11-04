import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(69);
const hop = (a: string, b: string) => just(69, a, b, hyp);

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

// release-next: Os → On, Os
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, i \\Os, &Tm(r),', 'release');
// Bubble On left past IsCpo to after In Ps
step(',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), i \\Os, &Tm(r),', 'On/IsCpo');
// nsiin
step(',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),', 'nsiin');
// Park On left of nPu for hyp contiguity: In Pn, IsCpo contiguous (Os, Tm after OK)
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),', 'On/nPu');
// Hyp inserts Rcpo
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'hyp');
// Bring On next to In for rev: move nPu past In
step(',i \\On, \\In \\Pn i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'nPu/In');
// Reverse nsiin
step(',\\In \\Ps i, i \\On, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'rev');
// Move On next to Os and absorb
step(',\\In \\Ps i, i \\nPu, i \\On, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'On past nPu');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\On, Rcpo(i;r), i \\Os, &Tm(r),', 'On past IsCpo');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\On, i \\Os, &Tm(r),', 'On past Rcpo');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'absorb');
// nPu front
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'nPu front');

console.log('\nn=', path.length, checkPath(69, path, false, hyp) < 0 ? 'CLEAR' : 'stuck');
fs.writeFileSync('out/ch27-69-then-path.json', JSON.stringify(path, null, 2));
