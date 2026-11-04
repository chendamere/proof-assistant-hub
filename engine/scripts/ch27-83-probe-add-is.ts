/**
 * Find a legal path that ADDS IsCpo(i2;r10) while keeping IsCpo(i1;r10).
 */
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

const start = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

// Target: add IsCpo(i2;r10)
const goalTok = 'IsCpo(i_2;r_10)';

type Node = { expr: string; path: string[]; via: string[] };
const q: Node[] = [{ expr: start, path: [], via: [] }];
const seen = new Set<string>([fp(start)]);
const maxDepth = 8;
const maxNodes = 8000;
let explored = 0;
let found: Node | null = null;

function neighbors(cur: string): Array<{ next: string; rule: string }> {
  const A = split(cur);
  const out: Array<{ next: string; rule: string }> = [];
  const tryHop = (next: string, label: string) => {
    const j = hop(cur, next);
    if (j) out.push({ next: fp(next), rule: `${label}:${j}` });
  };

  // adjacent swaps
  for (let i = 0; i + 1 < A.length; i++) {
    const B = A.slice();
    [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
    tryHop(join(B), `swap${i}`);
  }

  // unfold one IsCpo
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m) continue;
    const B = A.slice();
    B.splice(i, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
    tryHop(join(B), `unfold${i}`);
  }

  // fold adjacent nPc + Pu
  for (let i = 0; i + 1 < A.length; i++) {
    const m1 = A[i]!.match(/^(.+?)\\nPc\s+(.+)$/);
    const m2 = A[i + 1]!.match(/^(.+?)\\Pu$/);
    if (m1 && m2 && kk(m1[2]!) === kk(m2[1]!)) {
      const B = A.slice();
      B.splice(i, 2, `IsCpo(${m1[1]!.trim()};${m1[2]!.trim()})`);
      tryHop(join(B), `fold${i}`);
    }
    const m1b = A[i]!.match(/^(.+?)\\Pu$/);
    const m2b = A[i + 1]!.match(/^(.+?)\\nPc\s+(.+)$/);
    if (m1b && m2b && kk(m1b[1]!) === kk(m2b[2]!)) {
      const B = A.slice();
      B.splice(i, 2, `IsCpo(${m2b[1]!.trim()};${m2b[2]!.trim()})`);
      tryHop(join(B), `foldr${i}`);
    }
  }

  // rcpo-7 replace IsCpo along Ps
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m) continue;
    const ii = m[1]!.trim(),
      r = m[2]!.trim();
    for (const tok of A) {
      const ps = tok.match(/^(.+?)\\Ps\s+(.+)$/);
      if (!ps) continue;
      if (kk(ps[1]!) === kk(ii)) {
        const B = A.slice();
        B[i] = `IsCpo(${ps[2]!.trim()};${r})`;
        tryHop(join(B), `rcpo7f`);
      }
      if (kk(ps[2]!) === kk(ii)) {
        const B = A.slice();
        B[i] = `IsCpo(${ps[1]!.trim()};${r})`;
        tryHop(join(B), `rcpo7b`);
      }
    }
  }

  // rcpo-5: IsCpo(i;r) + j nPc r → add IsCpo(j;r)
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m) continue;
    const r = m[2]!.trim();
    for (let j = 0; j < A.length; j++) {
      const npc = A[j]!.match(/^(.+?)\\nPc\s+(.+)$/);
      if (!npc || kk(npc[2]!) !== kk(r)) continue;
      const jj = npc[1]!.trim();
      if (kk(jj) === kk(m[1]!)) continue;
      if (A.some((x) => kk(x) === kk(`IsCpo(${jj};${r})`))) continue;
      // insert IsCpo(j;r) after the nPc or after IsCpo
      for (const pos of [j + 1, i + 1, A.length]) {
        const B = A.slice();
        B.splice(pos, 0, `IsCpo(${jj};${r})`);
        tryHop(join(B), `rcpo5`);
      }
    }
  }

  // drop Rcpo via rcpo-52 (if soft works with context) — already null
  // drop duplicate tokens
  const counts = new Map<string, number[]>();
  A.forEach((x, i) => {
    const k = kk(x);
    if (!counts.has(k)) counts.set(k, []);
    counts.get(k)!.push(i);
  });
  for (const [, idxs] of counts) {
    if (idxs.length < 2) continue;
    if (idxs[1] === idxs[0]! + 1) {
      const B = A.slice();
      B.splice(idxs[1]!, 1);
      tryHop(join(B), 'undup');
    }
  }

  // add nPc beside IsCpo (rcpo-1 reverse style / drop reverse)
  for (let i = 0; i < A.length; i++) {
    const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m) continue;
    const ii = m[1]!.trim(),
      r = m[2]!.trim();
    const npc = `${ii} \\nPc ${r}`;
    if (A.some((x) => kk(x) === kk(npc))) continue;
    const B = A.slice();
    B.splice(i + 1, 0, npc);
    tryHop(join(B), 'addNpc');
  }

  return out;
}

console.log('BFS from stmt to add', goalTok);
outer: while (q.length && explored < maxNodes) {
  const n = q.shift()!;
  explored++;
  if (n.path.length >= maxDepth) continue;
  if (explored % 500 === 0) console.log('explored', explored, 'q', q.length, 'depth', n.path.length);
  for (const { next, rule } of neighbors(n.expr)) {
    if (seen.has(next)) continue;
    seen.add(next);
    const nn: Node = { expr: next, path: [...n.path, next], via: [...n.via, rule] };
    if (split(next).some((x) => kk(x) === kk(goalTok)) && split(n.expr).every((x) => kk(x) !== kk(goalTok))) {
      // check we still have IsCpo(i1;r10)
      if (split(next).some((x) => kk(x) === kk('IsCpo(i_1;r_10)'))) {
        found = nn;
        break outer;
      }
    }
    q.push(nn);
  }
}
console.log('explored', explored, 'seen', seen.size);
if (found) {
  console.log('FOUND depth', found.path.length);
  found.via.forEach((v, i) => console.log(i, v));
  console.log('final', found.expr.slice(0, 200));
} else {
  console.log('NOT FOUND');
  // show if any state has IsCpo(i2)
  let c = 0;
  for (const s of seen) {
    if (s.includes('IsCpo(i_2;r_10)')) {
      c++;
      if (c <= 3) console.log('has i2', s.slice(0, 150));
    }
  }
  console.log('states with IsCpo(i2;r10)', c);
}
