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

step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, i \\Os, &Tm(r),', 'release');
step(',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), i \\Os, &Tm(r),', 'On/IsCpo');
step(',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),', 'nsiin');
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),', 'On/nPu');
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'hyp');
step(',i \\On, \\In \\Pn i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'nPu/In');
step(',\\In \\Ps i, i \\On, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'rev');
// Os left past Rcpo, then On right to Os
step(',\\In \\Ps i, i \\On, i \\nPu, IsCpo(i;r), i \\Os, Rcpo(i;r), &Tm(r),', 'Os/Rcpo');
step(',\\In \\Ps i, i \\nPu, i \\On, IsCpo(i;r), i \\Os, Rcpo(i;r), &Tm(r),', 'On/nPu2');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\On, i \\Os, Rcpo(i;r), &Tm(r),', 'On/IsCpo2');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\Os, Rcpo(i;r), &Tm(r),', 'absorb');
// Os past Rcpo to final position (after Rcpo)
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'Os past Rcpo');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),', 'nPu front');

console.log('\nn=', path.length, checkPath(69, path, false, hyp) < 0 ? 'CLEAR' : 'stuck');
fs.writeFileSync('out/ch27-69-then-path.json', JSON.stringify(path, null, 2));
