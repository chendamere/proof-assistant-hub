import fs from 'fs';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { indexFor, ensure } from './ch26-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const byId = new Map([...axioms, ...definitions, ...theorems].map((r) => [r.id, r]));
const index = indexFor(38);
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(data.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
const p = data.proofs[key][0];

function tops(e: string) {
  const items: string[] = [];
  let d = 0, s = 0;
  const t = ensure(e);
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '{') d++;
    else if (t[i] === '}') d--;
    else if (t[i] === ',' && d === 0) {
      const x = t.slice(s, i).trim();
      if (x) items.push(x);
      s = i + 1;
    }
  }
  const tail = t.slice(s).trim();
  if (tail) items.push(tail);
  return items;
}
const join = (xs: string[]) => ',' + xs.join(',') + ',';
function why(a: string, b: string, id: string) {
  if (matchesDerivedBbTransition(a, b)) return 'derived';
  const rule = byId.get(id)!;
  const r = checkInferenceRules(a, b, rule.leftSide, rule.rightSide, { dagCache: index.dagCache });
  return r.match ? id : 'no';
}

// base 53: move r1 nPu across Oc
{
  const A = tops(p.base[53]);
  const i = A.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\nPu');
  console.log('base53 idx', i, 'next', A[i + 1], A[i + 2]);
  const n = A.slice();
  // r1 nPu, r1 Oc n1 -> r1 Oc n1, n1 nPu
  n.splice(i, 2, A[i + 1]!, 'n_1 \\nPu');
  console.log('base53 op6', why(join(A), join(n), 'theorems-of-operators-and-relationships-6-jnujcj0'));
}

// base 53 both transfers
{
  const A = tops(p.base[53]);
  const step = (xs: string[], who: string) => {
    const i = xs.findIndex((x) => x.replace(/\s+/g, '') === `${who}\\nPu`);
    const n = xs.slice();
    n.splice(i, 2, xs[i + 1]!, who === 'r_1' ? 'n_1 \\nPu' : 'n_2 \\nPu');
    return n;
  };
  const m1 = step(A, 'r_1');
  const m2 = step(m1, 'r_2');
  const R = tops(p.base[54]);
  const id = 'theorems-of-operators-and-relationships-6-jnujcj0';
  console.log('53 a', why(join(A), join(m1), id));
  console.log('53 b', why(join(m1), join(m2), id));
  console.log('53 end', join(m2).replace(/\s+/g, '') === join(R).replace(/\s+/g, ''));
}
{
  const A = tops(p.then[8]);
  console.log('then8 pcs', A.filter((x) => x.includes('Pc')).join(' | '));
}
{
  const A = tops(p.then[8]);
  const i = A.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\Pcr_10');
  console.log('then8 around', A.slice(i, i + 4).join(' | '));
  const n = A.slice();
  n[i + 1] = 'r_10 \\nPc r_2';
  console.log('then8 108', why(join(A), join(n), 'rules-of-node-connectivity-108-icjjncm'));
  const sym = 'rules-of-node-connectivity-14-incjjnc';
  const id = 'rules-of-node-connectivity-108-icjjncm';
  const j = n.findIndex((x) => x.replace(/\s+/g, '') === 'r_2\\Pcr_20');
  console.log('after108', n.slice(j, j + 3).join(' | '));
  const s1 = n.slice();
  // symmetry the r1 nPc r2 that follows r2 Pc, if that's what follows
  if ((s1[j + 1] || '').replace(/\s+/g, '') === 'r_1\\nPcr_2') {
    s1[j + 1] = 'r_2 \\nPc r_1';
    console.log('sym', why(join(n), join(s1), sym));
    const s2 = s1.slice();
    // 108 reverse: r2 Pc r20, r2 nPc r1 -> r2 Pc r20, r20 nPc r1
    s2[j + 1] = 'r_20 \\nPc r_1';
    console.log('108b', why(join(s1), join(s2), id));
    const s3 = s2.slice();
    s3[j + 1] = 'r_1 \\nPc r_20';
    console.log('sym2', why(join(s2), join(s3), sym));
    const R = tops(p.then[9]);
    console.log('t8 end', join(s3).replace(/\s+/g, '') === join(R).replace(/\s+/g, ''));
  }
}

// then 4 insert r1 nPs r10 after r10 Pu
{
  const A = tops(p.then[4]);
  const i = A.findIndex((x) => x.replace(/\s+/g, '') === 'r_{10}\\Pu');
  const n = A.slice();
  n.splice(i + 1, 0, 'r_1 \\nPs r_{10}');
  const ids = [
    'rules-of-node-connectivity-194-incjins',
    'rules-of-node-connectivity-111-isjjncm',
    'theorems-of-identical-node-comparison-75-isjisj',
  ];
  console.log('then4 insert', ids.map((id) => why(join(A), join(n), id)).join(','));
}
