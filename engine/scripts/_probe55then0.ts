/**
 * Build thm55 proof0 then path mirroring thm27 completely.
 */
import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const path: string[] = [];
function step(expr: string) {
  const e = ensure(expr);
  if (path.length) {
    const j = just(THM, path[path.length - 1]!, e, hyp);
    if (!j) {
      console.log('FAIL', path.length - 1, '->', path.length);
      console.log(' L', fp(path[path.length - 1]!));
      console.log(' R', fp(e));
      throw new Error('bad step at ' + (path.length - 1));
    }
    console.log(`${path.length - 1}->${path.length}: ${j}`);
  }
  path.push(e);
}

// Opening + unfold + approach nsiin (verified earlier)
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, Rcpo(i;r),');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, Cpo(r), r \\On, Rcpo(i;r),');
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), Cpo(r), i \\nPu, r \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\nPu, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), Cpo(r), i \\nPu, r \\On, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), \\In \\Ps i, r \\On, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, Cpo(r), i \\On, r \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, Cpo(r), r \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, IsCpo(i;r), i \\On, Cpo(r), r \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(i;r), Cpo(r), r \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), Cpo(r), r \\On, Rcpo(i;r),');
step(',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), Cpo(r), r \\On,');
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, i \\On, IsCpo(i;r), Rcpo(i;r), Cpo(r), r \\On,');

// Reverse dance like thm27 14-22, stmt Cpo,r On rides right of Rcpo
step(',i \\nPu, Cpo(r), r \\On, \\In \\Ps i, IsCpo(i;r), i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // rcpo-12
step(',i \\nPu, Cpo(r), r \\On, IsCpo(i;r), \\In \\Ps i, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // rcpo-13
step(',i \\nPu, IsCpo(i;r), Cpo(r), r \\On, \\In \\Ps i, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // rcpo-8
step(',i \\nPu, IsCpo(i;r), Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // next-order-6
step(',IsCpo(i;r), i \\nPu, Cpo(r), \\In \\Ps i, r \\On, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // IsCpo past nPu? thm27 uses rcpo-4 style from i nPu,IsCpo
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, Cpo(r), r \\On, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // derived
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // nsimn
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r), Cpo(r), r \\On,'); // rcpo-4
// fold
step(',\\In \\Ps i, IsCpo(i;r), i \\nPu, Rcpo(i;r), Cpo(r), r \\On,');
// closing dance
step(',IsCpo(i;r), \\In \\Ps i, i \\nPu, Rcpo(i;r), Cpo(r), r \\On,');
step(',IsCpo(i;r), i \\nPu, \\In \\Ps i, Rcpo(i;r), Cpo(r), r \\On,');
step(',i \\nPu, IsCpo(i;r), \\In \\Ps i, Rcpo(i;r), Cpo(r), r \\On,');
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r), Rcpo(i;r), Cpo(r), r \\On,');

console.log('\nOK path n=', path.length);
for (const s of path) {
  console.log('\\Rq,', fp(s).replace(/^,/, '').replace(/,$/, ''), ',\\\\');
}
