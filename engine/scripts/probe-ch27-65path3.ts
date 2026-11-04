import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

const path: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'];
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

// Opening through hyp (same as path2)
step(',i \\On, i \\Op, i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'create');
step(',i \\Op, i \\On, i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On/Op');
step(',i \\Op, i \\nPu, i \\On, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On/nPu');
step(',i \\Op, i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On past In');
step(',i \\Op, i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'nsiin');
step(',i \\Op, i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On left nPu');
step(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On left Op');
step(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'hyp');

// Get On adjacent to In Pn: park Op after In (not past IsCpo), move nPu past In
step(',i \\On, i \\nPu, i \\Op, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'Op/nPu');
step(',i \\On, i \\nPu, \\In \\Pn i, i \\Op, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'Op past In');
step(',i \\On, \\In \\Pn i, i \\nPu, i \\Op, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'nPu past In');

// Reverse nsiin
step(',\\In \\Ps i, i \\On, i \\nPu, i \\Op, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'rev nsiin');

// Gather On+Op and eliminate. Current: In Ps, i On, i nPu, i Op, IsCpo, Rcpo, Fam
// Move nPu out from between On and Op
step(',\\In \\Ps i, i \\On, i \\Op, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'nPu past Op');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'elim OnOp');

// nPu to front for final
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'nPu front');

console.log('\nFULL PATH n=', path.length);
const fail = checkPath(65, path, false, hyp);
console.log(fail < 0 ? 'CLEAR' : 'stuck at ' + fail);
if (fail >= 0) checkPath(65, path, true, hyp);
fs.writeFileSync('out/ch27-65-then-path.json', JSON.stringify(path, null, 2));
