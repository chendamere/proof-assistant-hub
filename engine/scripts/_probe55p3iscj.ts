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
function showAdj(L: string, label: string) {
  console.log('---', label);
  console.log('L', fingerprint(L));
  const a = atoms(L);
  for (let i = 0; i < a.length - 1; i++) {
    const b = a.slice();
    [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
    const c = join(b);
    const j = just(THM, L, c, hyp);
    if (j) console.log('  adj', j, fingerprint(c));
  }
}

// After parking IsCi left of In:
const L1 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
showAdj(L1, 'IsCi left of In');
const R1 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), \\In \\Ps i, i \\On, i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
console.log('IsCj past i nPc?', just(THM, L1, R1, hyp));

// Park IsCi all the way left:
const L2 =
  ',IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
const R2 =
  ',IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, i \\nPc r_2, IsCpo(j;r_2), j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
console.log('IsCj past i nPc with IsCi far left?', just(THM, L2, R2, hyp));
showAdj(L2, 'IsCi far left');

// Alternative: move i On right past IsCj,P to before Rcpoj without moving IsCj
const L3 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(j;r_2), Rcpo(i;r_1),';
showAdj(L3, 'iOn before Rcpoj, IsCj still left of P');
const dropBad =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1),';
console.log('drop with IsCj not contig?', just(THM, L3, dropBad, hyp));

// Move Rcpoj left past P to IsCj
const L4 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), Rcpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1),';
console.log(
  'IsCj Rcpoj contig (Rcpoj left)?',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    L4,
    hyp
  )
);
showAdj(
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  'post rev — can Rcpoj move left?'
);

// Can Rcpoj swap with r1 nPc?
const L5 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, Rcpo(j;r_2), r_1 \\nPc r_2, Rcpo(i;r_1),';
console.log(
  'Rcpoj past r1nPc left',
  just(
    THM,
    ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    L5,
    hyp
  )
);
