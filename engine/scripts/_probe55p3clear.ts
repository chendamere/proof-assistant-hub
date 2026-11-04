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
function showAdj(L: string) {
  const a = atoms(L);
  for (let i = 0; i < a.length - 1; i++) {
    const b = a.slice();
    [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
    const c = join(b);
    const j = just(THM, L, c, hyp);
    if (j) console.log('  adj', j, fingerprint(c));
  }
}

// Start from post rev with iOn moved right before Rcpoi:
let cur =
  ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),';
console.log('start');
showAdj(cur);

// Goal: bubble In, IsCi, IsCj, P, Rcpoj all LEFT past r1 On, Cpo, i nPu
// First In past r1 On left
const steps = [
  ',i \\nPu, Cpo(r_1), \\In \\Ps i, r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
  ',i \\nPu, \\In \\Ps i, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(i;r_1), IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
];
for (const n of steps) {
  const j = just(THM, cur, n, hyp);
  console.log('step', j, fingerprint(n).slice(0, 70));
  if (!j) {
    showAdj(cur);
    break;
  }
  cur = n;
}

// Now try IsCi left past unfold — need IsCi next to r1 On first; currently after r1 On
// cur: In, i nPu, Cpo, r1 On, IsCi, IsCj, P, Rcpoj, i On, Rcpoi
console.log('--- move IsCi left past unfold via rcpo-8 ---');
const isciSteps = [
  // rcpo-8: IsCi past Cpo,r1 On going left? That needs IsCi after Cpo,r On
  // Currently IsCi is after r1 On. rcpo-8 reverse: Cpo,r On, IsCi → IsCi, Cpo, r On
  ',\\In \\Ps i, i \\nPu, IsCpo(i;r_1), Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),',
];
for (const n of isciSteps) {
  const j = just(THM, cur, n, hyp);
  console.log('isci', j, fingerprint(n).slice(0, 70));
  if (!j) {
    showAdj(cur);
    break;
  }
  cur = n;
}

// Fold test once we have In, IsCi, i nPu, Cpo, r1 On, i On, Rcpoi with junk between r1 On and i On still
console.log('--- can i On move left past Rcpoj,P,IsCj to r1 On? ---');
const ionL =
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Cpo(r_1), r_1 \\On, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(j;r_2), i \\On, Rcpo(i;r_1),';
showAdj(ionL);
