import { just, fingerprint as fp, ensure } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

// After job2 state
let cur = fp(
  ',i_1 \\Ps i_2,IsCpo(i_1;r_10),IsCpo(i_2;r_10),IsCpo(j_1;r_10),IsCpo(j_2;r_10),j_1 \\Ps j_2,IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// Unfold i1;r10, add nPc20, then move Ps RIGHT past nPc20
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const B = A.slice();
  B.splice(i, 1, 'i_1 \\nPc r_10', 'r_10 \\Pu');
  console.log('unfold', hop(cur, join(B)));
  cur = fp(join(B));
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const B = A.slice();
  B.splice(i + 1, 0, 'i_1 \\nPc r_20');
  console.log('add', hop(cur, join(B)));
  cur = fp(join(B));
}

console.log('start', split(cur).map((x, i) => `${i}:${x}`).join(' | '));

// Move Ps right until it is RIGHT of nPc20
for (let g = 0; g < 40; g++) {
  const A = split(cur);
  const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const iNpc = A.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  console.log(`g=${g} Ps@${iPs} nPc@${iNpc} right=${A[iPs + 1]}`);
  if (iPs > iNpc) {
    console.log('Ps right of nPc — ready to bubble left');
    break;
  }
  // try swap Ps right
  const B = A.slice();
  [B[iPs], B[iPs + 1]] = [B[iPs + 1]!, B[iPs]!];
  let j = hop(cur, join(B));
  if (j) {
    console.log('  Ps right past', A[iPs + 1], j);
    cur = fp(join(B));
    continue;
  }
  // unfold blocker to the right
  const blocker = A[iPs + 1]!;
  console.log('  blocked by', blocker);
  const m = blocker.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  if (m && kk(blocker) !== kk('IsCpo(i_1;r_20)')) {
    const C = A.slice();
    C.splice(iPs + 1, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
    j = hop(cur, join(C));
    console.log('  unfold', j);
    if (j) {
      cur = fp(join(C));
      continue;
    }
  }
  // If blocker is target is1: try swap is1 with nPc first so Ps can swap with nPc
  if (kk(blocker) === kk('IsCpo(i_1;r_20)')) {
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
    if (iIs + 1 < A.length && kk(A[iIs + 1]!) === kk('i_1 \\nPc r_20')) {
      const C = A.slice();
      [C[iIs], C[iIs + 1]] = [C[iIs + 1]!, C[iIs]!];
      j = hop(cur, join(C));
      console.log('  is1<->npc', j);
      if (j) {
        cur = fp(join(C));
        continue;
      }
    }
    // Drop all Rcpos? try one by one soft
    for (let ri = 0; ri < A.length; ri++) {
      if (!A[ri]!.startsWith('Rcpo')) continue;
      const C = A.slice();
      C.splice(ri, 1);
      j = hop(cur, join(C));
      if (j) {
        console.log('  dropped', A[ri], j);
        cur = fp(join(C));
        break;
      }
    }
    if (!j) {
      console.log('STUCK');
      break;
    }
    continue;
  }
  console.log('STUCK hard');
  break;
}
