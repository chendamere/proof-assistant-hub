/**
 * Hand-build thm55 proof1 then mirroring proof0 adjacent steps with passengers.
 */
import fs from 'fs';
import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 1);
const path: string[] = [];

function step(expr: string, note = '') {
  const e = ensure(expr);
  if (path.length) {
    const j = just(THM, path[path.length - 1]!, e, hyp);
    if (!j) {
      console.log('FAIL', path.length - 1, note);
      console.log(' L', fingerprint(path[path.length - 1]!));
      console.log(' R', fingerprint(e));
      // probe adj
      const a = atoms(path[path.length - 1]!);
      for (let i = 0; i < a.length - 1; i++) {
        const b = a.slice();
        [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
        const cand = join(b);
        const jj = just(THM, path[path.length - 1]!, cand, hyp);
        if (jj) console.log('  okadj', jj, fingerprint(cand));
      }
      throw new Error('bad@' + (path.length - 1));
    }
    console.log(`${path.length - 1}->${path.length}: ${j}${note ? ' // ' + note : ''}`);
  }
  path.push(e);
}

function atoms(s: string): string[] {
  const t = fingerprint(s).replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of t) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(a: string[]) {
  return ensure(a.join(', '));
}

// ===== Opening dance (verified) =====
step(',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),');

// unfold
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),'
);
// i On left of Cpo(r1) block (like p0)
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// Mirror p0:
// Rq, IsCpo, In, P..., i nPu, i On, Cpo(r1), r1 On, Rcpo
step(
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// p0: IsCpo, Cpo, r On, In, i nPu, i On, Cpo, r On, Rcpo
// Here P plays role of first Cpo,r On — move In past P
step(
  ',IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// p0: IsCpo, Cpo, r On, i nPu, In, i On, ...
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// p0: IsCpo, i nPu, Cpo, r On, In, i On, ...
// Move nPu left past P adjacent
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
step(
  ',IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// p0: i nPu, IsCpo, Cpo, r On, In, i On, ...
step(
  ',i \\nPu, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// p0: i nPu, Cpo, r On, IsCpo, In, i On, ...
// Move IsCpo right past P
step(
  ',i \\nPu, i \\nPc r_2, IsCpo(i;r_1), r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, IsCpo(i;r_1), Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
step(
  ',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), IsCpo(i;r_1), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// PROBLEM: Cpo(r1),r1 On are on the RIGHT of i On, but we need them on the LEFT (with i nPu).
// Also P should be RIGHT of IsCpo for hyp, not LEFT.
//
// Current: i nPu, P..., IsCpo, In Ps, i On, Cpo(r1), r1 On, Rcpo
// Want before nsiin: i nPu, Cpo(r1), r1 On, In Ps, i On, IsCpo, P..., Rcpo
//
// So need to:
// 1. Move Cpo(r1), r1 On left past i On, In, IsCpo, and... no wait they need to end left of In
// 2. Move P from left of IsCpo to right of IsCpo
//
// Better approach matching p0 more carefully:
// In p0 after "i nPu, Cpo, r On, IsCpo, In, i On, Cpo, r On, Rcpo":
//   left Cpo,rOn = passenger (original)
//   right Cpo,rOn = from unfold
// Then: i nPu, Cpo, r On, In, IsCpo, i On, Cpo, r On, Rcpo  (rcpo-13)
// Then: i nPu, Cpo, r On, In, i On, IsCpo, Cpo, r On, Rcpo  (IsCpo past i On)
// Then nsiin
//
// For p1, "passenger" is P not Cpo(r1). Unfold gives Cpo(r1),r1 On.
// So left of In should be: i nPu, Cpo(r1), r1 On  (unfold parked left)
// Right of IsCpo: P..., Rcpo
//
// From current: i nPu, P, IsCpo, In, i On, Cpo(r1), r1 On, Rcpo
// Strategy:
// A. Move Cpo(r1), r1 On left to sit after i nPu (bubble left)
// B. Move P right past IsCpo to before Rcpo
// Or rethink from unfold differently — park Cpo(r1) left earlier like p0 does.

// From current, try: rcpo-13 IsCpo past In first
step(
  ',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, IsCpo(i;r_1), i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);
// IsCpo past i On (rcpo-12)
step(
  ',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, Rcpo(i;r_1),'
);

// Now: i nPu, P, In Ps, i On, IsCpo, Cpo(r1), r1 On, Rcpo
// Need Cpo(r1),r1 On left AND P right of IsCpo.
// Move Cpo(r1) left past IsCpo? That would put Cpo(r1) between i On and IsCpo — bad for nsiin.
// Move Cpo(r1),r1 On further left past i On, In, P to after i nPu:
step(
  ',i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), IsCpo(i;r_1), r_1 \\On, Rcpo(i;r_1),'
); // maybe not

console.log('at', path.length, fingerprint(path[path.length - 1]!));
