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

// After IsCj parked before nPu:
let cur =
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),';

const seq = [
  // bubble each P past i On, r1 On, Cpo, nPu
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\nPc r_2, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, Cpo(r_1), i \\nPc r_2, r_1 \\On, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPu, i \\nPc r_2, Cpo(r_1), r_1 \\On, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
];

for (let i = 0; i < seq.length; i++) {
  const j = just(THM, cur, seq[i]!, hyp);
  console.log('P0', i, j);
  if (!j) {
    showAdj(cur, 'fail P0');
    break;
  }
  cur = seq[i]!;
}

if (fingerprint(cur).includes('i \\nPc r_2,i \\nPu') || fingerprint(cur).includes('i \\nPc r_2, i \\nPu') || cur.includes('i \\nPc r_2, i \\nPu')) {
  console.log('inPc parked before nPu');
  // continue jnPc
  const seq2 = [
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), j \\nPc r_1, r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ];
  // fix: from cur = In,IsCi,IsCj,inPc,nPu,Cpo,r1On,iOn,jnPc,r1nPc,Rcpoj,Rcpoi
  const seq2b = [
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), r_1 \\On, j \\nPc r_1, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, Cpo(r_1), j \\nPc r_1, r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, i \\nPu, j \\nPc r_1, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
    ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, i \\nPu, Cpo(r_1), r_1 \\On, i \\On, r_1 \\nPc r_2, Rcpo(j;r_2), Rcpo(i;r_1),',
  ];
  for (let i = 0; i < seq2b.length; i++) {
    const j = just(THM, cur, seq2b[i]!, hyp);
    console.log('P1', i, j);
    if (!j) {
      showAdj(cur, 'fail P1');
      break;
    }
    cur = seq2b[i]!;
  }
}

showAdj(cur, 'current');
console.log('fold?', just(
  THM,
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\nPu, Rcpo(i;r_1),',
  hyp
));
