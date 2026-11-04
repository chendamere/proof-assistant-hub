/**
 * Complete thm55 proof1 then path from verified prefix.
 */
import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 1);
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

// Verified prefix
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),');

// Target before hyp: i nPu, Cpo(r1), r1 On, i On, In Pn, IsCpo, i nPc, r1 nPc, Cpo(r2), Rcpo
// OR with Cpo(r2) next to IsCpo for hyp: hyp needs In Pn, IsCpo, i nPc, r1 nPc, Cpo(r2), Rcpo

// Move IsCpo past nPc and Cpo(r2) toward In, leaving Cpo(r1) left
// Now: i nPu, IsCpo, i nPc, r1 nPc, Cpo(r2), Cpo(r1), r1 On, In Ps, i On, Rcpo
step(',i \\nPu, i \\nPc r_2, IsCpo(i;r_1), r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), Cpo(r_2), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), IsCpo(i;r_1), Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), IsCpo(i;r_1), \\In \\Ps i, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), Cpo(r_2), \\In \\Ps i, i \\On, Rcpo(i;r_1),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_2), i \\On, Rcpo(i;r_1),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), \\In \\Ps i, i \\On, Cpo(r_2), Rcpo(i;r_1),');
step(',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), i \\On, Cpo(r_2), Rcpo(i;r_1),');
// This is getting messy. Simpler: follow existing TeX structure of proof1 but with opening dance mids.

console.log('at', path.length, fp(path[path.length - 1]!));
