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
  console.log(fingerprint(L));
  const a = atoms(L);
  for (let i = 0; i < a.length - 1; i++) {
    const b = a.slice();
    [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
    const c = join(b);
    const j = just(THM, L, c, hyp);
    if (j) console.log('  adj', j, fingerprint(c));
  }
}

const seq = [
  // post rev
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  // In left past r1 On, Cpo, nPu
  ',i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',\\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  // IsCi past i On left
  ',\\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  // rcpo-8 IsCi past Cpo,r1 On
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  // nPu past In to allow IsCi past nPu? Or IsCi past nPu directly
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
];

let cur = seq[0]!;
console.log('0 start');
for (let i = 1; i < seq.length; i++) {
  const j = just(THM, cur, seq[i]!, hyp);
  console.log(i, j);
  if (!j) {
    showAdj(cur, 'fail at ' + i);
    break;
  }
  cur = seq[i]!;
}

if (cur === seq[seq.length - 1]) {
  console.log('IsCi parked. Now IsCj...');
  showAdj(cur, 'after IsCi park');
  // IsCj past i On
  const a =
    ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
  console.log('IsCj past iOn', just(THM, cur, a, hyp));
  // IsCj past r1 On, Cpo?
  const b =
    ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), IsCpo(j;r_2), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
  console.log('IsCj past r1On', just(THM, a, b, hyp));
  const c =
    ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
  console.log('IsCj past Cpo', just(THM, b, c, hyp));
  const d =
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';
  console.log('IsCj past nPu', just(THM, c, d, hyp));
}
