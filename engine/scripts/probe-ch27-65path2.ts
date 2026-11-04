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

// 1. Create On+Op at front
step(',i \\On, i \\Op, i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'create');

// 2. Bubble On right to after In Ps: On past Op, nPu, then sit after In
step(',i \\Op, i \\On, i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On/Op');
step(',i \\Op, i \\nPu, i \\On, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On/nPu');
// Need In Ps, i On — currently i On, In Ps. Swap:
step(',i \\Op, i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On past In');

// 3. nsiin-35
step(',i \\Op, i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'nsiin');

// 4. Park On left (out of hyp region): move On left past nPu, past Op to front
step(',i \\Op, i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On left nPu');
step(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', 'On left Op');

// 5. Gradual: get In Pn, IsCpo contiguous (already are), park nPu if needed, hyp
// Current: i On, i Op, i nPu, In Pn, IsCpo, Fam, Rcpo — hyp should work
step(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'hyp');

// 6. Bring On next to In Pn for reverse: move nPu/Op out between On and In
// Current: i On, i Op, i nPu, In Pn, IsCpo, Rcpo, Fam
step(',i \\On, i \\nPu, i \\Op, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'Op past nPu');
// Need Op past In or nPu past On... get On adjacent to In
// Try: move Op right past In, IsCpo, Rcpo, Fam
step(',i \\On, i \\nPu, \\In \\Pn i, i \\Op, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'Op past In');
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), i \\Op, Rcpo(i;r), &Fam(r),', 'Op past IsCpo');
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\Op, &Fam(r),', 'Op past Rcpo');
step(',i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,', 'Op past Fam');

// Now: i On, i nPu, In Pn, IsCpo, Rcpo, Fam, i Op
// Need i On, In Pn — move nPu out
step(',i \\On, \\In \\Pn i, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\Op,', 'nPu past In');
step(',i \\On, \\In \\Pn i, IsCpo(i;r), i \\nPu, Rcpo(i;r), &Fam(r), i \\Op,', 'nPu past IsCpo');
// nPu past Rcpo? for expand adjacency — or park nPu at end
step(',i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), i \\nPu, &Fam(r), i \\Op,', 'nPu past Rcpo');
step(',i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, i \\Op,', 'nPu past Fam');

// 7. Reverse nsiin
step(',\\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, i \\Op,', 'rev nsiin');

// 8. Bubble On right to Op and eliminate
step(',\\In \\Ps i, IsCpo(i;r), i \\On, Rcpo(i;r), &Fam(r), i \\nPu, i \\Op,', 'On past IsCpo');
step(',\\In \\Ps i, IsCpo(i;r), Rcpo(i;r), i \\On, &Fam(r), i \\nPu, i \\Op,', 'On past Rcpo');
step(',\\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\On, i \\nPu, i \\Op,', 'On past Fam');
step(',\\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu, i \\On, i \\Op,', 'On past nPu');
step(',\\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r), i \\nPu,', 'elim OnOp');

// 9. Reorder nPu to front
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'nPu front');

console.log('\nFULL PATH n=', path.length);
const fail = checkPath(65, path, true, hyp);
console.log(fail < 0 ? 'CLEAR' : 'stuck at ' + fail);
fs.writeFileSync('out/ch27-65-then-path.json', JSON.stringify(path, null, 2));
