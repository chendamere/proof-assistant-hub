import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(63);
const hop = (a: string, b: string) => just(63, a, b, hyp);
const hop0 = (a: string, b: string) => just(63, a, b, null);

console.log('-- then --');
const thenp: string[] = [',i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),'];
function tstep(next: string, label: string) {
  const j = hop(thenp[thenp.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(thenp[thenp.length - 1]!));
    console.log(' R', fp(next));
    throw new Error(label);
  }
  thenp.push(fp(next));
}
tstep(',i \\On, i \\Op, i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'create');
tstep(',i \\Op, i \\On, i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'On/Op');
tstep(',i \\Op, i \\nPu, i \\On, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'On/nPu');
tstep(',i \\Op, i \\nPu, \\In \\Ps i, i \\On, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'On/In');
tstep(',i \\Op, i \\nPu, i \\On, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'nsiin');
tstep(',i \\Op, i \\On, i \\nPu, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'OnL1');
tstep(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', 'OnL2');
tstep(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'hyp');
tstep(',i \\On, i \\nPu, i \\Op, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'Op1');
tstep(',i \\On, i \\nPu, \\In \\Pn i, i \\Op, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'Op2');
tstep(',i \\On, \\In \\Pn i, i \\nPu, i \\Op, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'nPu/In');
tstep(',\\In \\Ps i, i \\On, i \\nPu, i \\Op, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'rev');
tstep(',\\In \\Ps i, i \\On, i \\Op, i \\nPu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'nPu/Op');
tstep(',\\In \\Ps i, i \\nPu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'elim');
tstep(',i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'front');
console.log('THEN', checkPath(63, thenp, false, hyp) < 0 ? 'CLEAR' : 'stuck');

console.log('\n-- base probes --');
const show = (n: string, a: string, b: string) => console.log(n, hop0(a, b) ?? 'FAIL');
show(
  'i Pu via Ps',
  ',i \\Pu, i \\Ps i_0,',
  ',i \\Ps i_0, i_0 \\Pu,'
);
show(
  'gradual Pu past Ps',
  ',i \\Pu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),',
  ',i \\Ps i_0, i \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),'
);
show(
  'Pu transfer',
  ',i \\Ps i_0, i \\Pu,',
  ',i \\Ps i_0, i_0 \\Pu,'
);

fs.writeFileSync('out/ch27-63-then-path.json', JSON.stringify(thenp, null, 2));
