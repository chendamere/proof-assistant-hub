import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 2);
const fp = fingerprint;
const path: string[] = [];
function step(expr: string) {
  const e = ensure(expr);
  if (path.length) {
    const j = just(THM, path[path.length - 1]!, e, hyp);
    if (!j) {
      console.log('FAIL', path.length - 1);
      console.log(' L', fp(path[path.length - 1]!));
      console.log(' R', fp(e));
      throw new Error('bad ' + (path.length - 1));
    }
    console.log(`${path.length - 1}->${path.length}: ${j}`);
  }
  path.push(e);
}

// verified through hyp+reverse to fold-prep
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Rcpo(i;r), Rcpo(j;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), IsCpo(j;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), IsCpo(j;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), \\In \\Ps i, i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, IsCpo(j;r), i \\On, Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, IsCpo(i;r), i \\On, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),');
step(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, IsCpo(i;r), i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',IsCpo(i;r), i \\nPu, Cpo(r), \\In \\Ps i, r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
// to TeX414 shape
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
// add i nPc + TeX midgame
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\nPc r, Cpo(r), r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
// gradual i nPc rightward
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), i \\nPc r, r \\On, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\nPc r, IsCpo(j;r), i \\On, Rcpo(j;r), Rcpo(i;r),');
// move i On past Rcpo(j) first (thm34 tip)
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, i \\nPc r, IsCpo(j;r), Rcpo(j;r), i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), Cpo(r), r \\On, IsCpo(j;r), i \\nPc r, Rcpo(j;r), i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\nPc r, Cpo(r), r \\On, IsCpo(j;r), Rcpo(j;r), i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\nPc r, IsCpo(j;r), Cpo(r), r \\On, Rcpo(j;r), i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, i \\nPu, IsCpo(i;r), i \\nPc r, IsCpo(j;r), Rcpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, i \\nPc r, IsCpo(j;r), Rcpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, i \\nPc r, Rcpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPc r, i \\nPu, Rcpo(j;r), Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPc r, Rcpo(j;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPc r, Rcpo(j;r), i \\nPu, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPc r, i \\nPu, Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\nPc r, IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), IsCpo(j;r), Rcpo(j;r), Rcpo(i;r),');

console.log('\nOK n=', path.length);
for (const s of path) console.log('\\Rq,', fp(s).replace(/^,/, '').replace(/,$/, ''), ',\\\\');
