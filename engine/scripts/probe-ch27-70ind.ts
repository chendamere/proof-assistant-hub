import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

// After we add induction, hypFor(70) will work. For now build paths with synthetic hyp.
const hyp = {
  leftSide: ',\\In \\Pn i, IsCpo(i;r), R(i), &Tm(r),',
  rightSide: ',\\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Tm(r),',
};
const hop = (a: string, b: string) => just(70, a, b, hyp);
const hop0 = (a: string, b: string) => just(70, a, b, null);

console.log('-- base --');
const base: string[] = [',i \\Pu, IsCpo(i;r), R(i), &Tm(r),'];
function bstep(next: string, label: string) {
  const j = hop0(base[base.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error(label);
  base.push(fp(next));
}
bstep(',IsCpo(i;r), i \\Pu, R(i), &Tm(r),', 'IsCpo/Pu');
bstep(',IsCpo(i;r), i \\Pu, &Tm(r),', 'drop R');
bstep(',IsCpo(i;r), i \\Pu, Rcpo(i;r), &Tm(r),', 'add Rcpo');
bstep(',i \\Pu, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'Pu front');
console.log('BASE', checkPath(70, base, false) < 0 ? 'CLEAR' : 'stuck');

console.log('\n-- then --');
const thenp: string[] = [',i \\nPu, \\In \\Ps i, IsCpo(i;r), R(i), &Tm(r),'];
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

// create On path (don't expand R)
tstep(',i \\On, i \\Op, i \\nPu, \\In \\Ps i, IsCpo(i;r), R(i), &Tm(r),', 'create');
tstep(',i \\Op, i \\On, i \\nPu, \\In \\Ps i, IsCpo(i;r), R(i), &Tm(r),', 'On/Op');
tstep(',i \\Op, i \\nPu, i \\On, \\In \\Ps i, IsCpo(i;r), R(i), &Tm(r),', 'On/nPu');
tstep(',i \\Op, i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), R(i), &Tm(r),', 'On/In');
tstep(',i \\Op, i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), R(i), &Tm(r),', 'nsiin');
tstep(',i \\Op, i \\On, i \\nPu, \\In \\Pn i, IsCpo(i;r), R(i), &Tm(r),', 'On left nPu');
tstep(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), R(i), &Tm(r),', 'On left Op');
tstep(',i \\On, i \\Op, i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'hyp');
tstep(',i \\On, i \\nPu, i \\Op, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'Op/nPu');
tstep(',i \\On, i \\nPu, \\In \\Pn i, i \\Op, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'Op/In');
tstep(',i \\On, \\In \\Pn i, i \\nPu, i \\Op, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'nPu/In');
tstep(',\\In \\Ps i, i \\On, i \\nPu, i \\Op, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'rev');
tstep(',\\In \\Ps i, i \\On, i \\Op, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'nPu/Op');
tstep(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'elim');
tstep(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), &Tm(r),', 'nPu front');

console.log('THEN', checkPath(70, thenp, false, hyp) < 0 ? 'CLEAR' : 'stuck');
fs.writeFileSync(
  'out/ch27-70-ind-path.json',
  JSON.stringify({ base, then: thenp }, null, 2)
);
