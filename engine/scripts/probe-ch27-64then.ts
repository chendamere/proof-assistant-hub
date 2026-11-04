import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(64);
console.log('hyp', hyp);
const hop = (a: string, b: string) => just(64, a, b, hyp);

const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),'];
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

// create On path like 65/69/70
step(',i \\On, i \\Op, i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'create');
step(',i \\Op, i \\On, i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'On/Op');
step(',i \\Op, i \\nPu, i \\On, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'On/nPu');
step(',i \\Op, i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'On/In');
step(',i \\Op, i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'nsiin');
step(',i \\Op, i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'OnL nPu');
step(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'OnL Op');
step(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'hyp');
step(',i \\On, i \\nPu, i \\Op, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'Op/nPu');
step(',i \\On, i \\nPu, \\In \\Pn i, i \\Op, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'Op/In');
step(',i \\On, \\In \\Pn i, i \\nPu, i \\Op, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'nPu/In');
step(',\\In \\Ps i, i \\On, i \\nPu, i \\Op, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'rev');
step(',\\In \\Ps i, i \\On, i \\Op, i \\nPu, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'nPu/Op');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'elim');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'nPu front');

console.log('\n', checkPath(64, path, false, hyp) < 0 ? 'THEN CLEAR' : 'stuck');
fs.writeFileSync('out/ch27-64-then-path.json', JSON.stringify(path, null, 2));
