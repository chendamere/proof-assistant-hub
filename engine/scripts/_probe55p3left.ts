import { just, hypFor, fingerprint, ensure } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 3);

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

// Can any P atom move left past IsCj?
const L =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';

console.log('=== fold3 results already printed separately ===');

// Reorder to j nPc next to IsCj, try j nPc left past IsCj
console.log(
  'jnPc left past IsCj',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), j \\nPc r_1, i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), j \\nPc r_1, IsCpo(j;r_2), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

// Drop Rcpoi from post-hyp after arranging IsCi, Rcpoi, i On
// Current post-hyp: ..., i On, IsCi, IsCj, P, Rcpoj, Rcpoi
// Move i On right all the way past everything to after Rcpoi, then... drop needs IsC, Rcpo, X On, other?
// p2 drop: IsCj, Rcpoj, i On, Rcpoi → ~, IsCj, i On, Rcpoi
// So the On after the Rcpo being dropped is the SAME i from the OTHER Rcpo's On?

// For dropping Rcpoi: need IsCi, Rcpoi, ??? On, ???
// From probe: IsCi, Rcpoi, i On works with i On AFTER Rcpoi!

console.log(
  'drop Rcpoi: IsCi Rcpoi iOn',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), IsCpo(i;r_1), Rcpo(i;r_1), i \\On,',
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), \\sim, IsCpo(i;r_1), i \\On,',
    hyp
  )
);

// But wait - if we already have Cpo,r1 On,i On unfolded FROM Rcpoi, dropping Rcpoi via 52 seems different from folding.

// NEW IDEA: move everything left of unfold past so we get contiguous fold
// From: i nPu, Cpo, r1 On, In, IsCi, IsCj, P, Rcpoj, i On, Rcpoi
// Move In left past r1 On, Cpo, nPu:
console.log(
  'path: In left',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    ',i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
    hyp
  )
);

// After clearing In,IsCi,IsCj,P,Rcpoj all to the LEFT of i nPu,Cpo,r1 On,i On,Rcpoi
// fold: In, IsCi, IsCj, P, Rcpoj, i nPu, Cpo, r1 On, i On, Rcpoi → In, IsCi, IsCj, P, Rcpoj, Rcpoi

console.log(
  'fold after junk left',
  just(
    THM,
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    hyp
  )
);

console.log(
  'fold with IsCi after nPu like p2 but Rcpoj before unfold',
  just(
    THM,
    ',\\In \\Ps i, IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    ',\\In \\Ps i, IsCpo(j;r_2), Rcpo(j;r_2), i \\nPu, IsCpo(i;r_1), Rcpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2,',
    hyp
  )
);
