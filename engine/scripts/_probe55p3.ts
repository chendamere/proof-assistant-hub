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

const L =
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, \\In \\Ps i, Rcpo(i;r_1),';
showAdj(L, 'In between iOn and Rcpoi');

const R =
  ',i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1), \\In \\Ps i,';
console.log('In past Rcpoi?', just(THM, L, R, hyp));

// Can we drop like p2 from: ..., IsCj, Rcpoj, i On, Rcpoi
const dropL =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),';
const dropR =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), \\sim, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, i \\On, Rcpo(i;r_1),';
console.log('drop from post-iOn?', just(THM, dropL, dropR, hyp));
showAdj(dropL, 'post iOn before Rcpoi');

// Try drop with IsCj,Rcpoj contiguous before i On
const dropL2 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, IsCpo(j;r_2), Rcpo(j;r_2), i \\On, Rcpo(i;r_1),';
const dropR2 =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, \\sim, IsCpo(j;r_2), i \\On, Rcpo(i;r_1),';
console.log('drop contig IsCj Rcpoj?', just(THM, dropL2, dropR2, hyp));
showAdj(dropL2, 'contig IsCj Rcpoj');
