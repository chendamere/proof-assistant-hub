import { just, ensure } from './ch19-lab';

const TH = 148;
function step(label: string, a: string, b: string) {
  const j = just(TH, a, b);
  console.log(`${label}: ${j ?? 'FAIL'}`);
  if (!j) {
    console.log('  A', ensure(a));
    console.log('  B', ensure(b));
  }
  return !!j;
}

// base@4 path: introduce trailing goal via 133 dup
const A = ',j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,';
const B = ',j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,';

const m1 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,'; // 82
const m2 = ',i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,'; // 133
const m3 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,'; // 82 on middle?
const m3b = ',i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_2 \\Pu,'; // after reorder then 133 j?
const m4 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2,'; // ?
const m5 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,';

console.log('--- path attempt 1 ---');
step('A→m1', A, m1);
step('m1→m2', m1, m2);
// from m2 need to get goal pair at end
const m2a = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,';
step('m2→m2a', m2, m2a);
const m2b = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2,';
step('m2a→m2b', m2a, m2b);
step('m2b→m5 via 133 j?', m2b, m5);
step('m5→B', m5, B);

console.log('\n--- path attempt 2: dup each at end ---');
step('A→m1', A, m1);
const p2 = ',i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,';
step('m1→p2 133', m1, p2);
const p3 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_2 \\Pu,';
// need m1 → dup j first?
const q1 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_2 \\Pu,';
step('m1→q1 133j', m1, q1);
const q2 = ',i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_2 \\Pu,';
step('q1→q2 133i', q1, q2);
// bubble i2 Pu leftward past one pair? or bubble trailing pair right of Pu
const q3 = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_1 \\Pne j_2,';
// from q1: move one j past Pu
step('q1→q3', q1, q3);
const q3b = ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,';
// Better systematic path using swap theorems

console.log('\n--- systematic from m1 ---');
const path = [m1];
function add(label: string, next: string) {
  const prev = path[path.length - 1]!;
  const ok = step(label, prev, next);
  if (ok) path.push(next);
  return ok;
}

add('82 lead', m1); // already
// Dup i at front
add('133 i', ',i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,');
// Move second i after j pair: i, i, j, Pu → i, j, i, Pu via 82 on i/j? 
// 82 is i Pne j, m Pne n ↔ m Pne n, i Pne j — swaps two Pne pairs
add('82 swap 2nd i with j', ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,');
// Now dup j: want i, j, j, i, Pu or i, j, i, j, Pu
add('133 j after first j?', ',i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu,');
add('82 swap trailing i/j', ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,');
// Now move Pu left past the trailing pair: use swap Pne with Pu (thm 561 area)
// ,i Pne j, m Pu, ↔ ,m Pu, i Pne j,
add('Pu past j', ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2,');
add('Pu past i', ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,');
add('→B 82', B);

console.log('\nfinal path length', path.length);
path.forEach((p, i) => console.log(i, p));
