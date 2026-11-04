import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
  return just(84, a, b) ?? null;
}

console.log('=== dup IsCpo via soft nPc/Pu fold ===');
console.log(
  'soft add both',
  hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\nPc r_10,r_10 \\Pu,'))
);
console.log(
  'fold extras',
  hop(fp(',IsCpo(i;r_10),i \\nPc r_10,r_10 \\Pu,'), fp(',IsCpo(i;r_10),IsCpo(i;r_10),'))
);
console.log(
  'one-hop soft to dup?',
  hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),IsCpo(i;r_10),'))
);

// soft add k2 nPc and k2 Pu in presence of IsCpo
console.log('\n=== soft add k2 atoms ===');
console.log('k2 nPc', hop(fp(',IsCpo(i;r_10),Rcpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\nPc r_10,Rcpo(i;r_10),')));
console.log('k2 Pu', hop(fp(',IsCpo(i;r_10),Rcpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\Pu,Rcpo(i;r_10),')));
console.log(
  'both',
  hop(
    fp(',IsCpo(i;r_10),Rcpo(i;r_10),'),
    fp(',IsCpo(i;r_10),k_2 \\nPc r_10,k_2 \\Pu,Rcpo(i;r_10),')
  )
);

// Full path from L
const L = stepsFor(84, 'base').map(fp)[14]!;
const R = stepsFor(84, 'base').map(fp)[15]!;
let cur = L;
const path: string[] = [];
function go(next: string, label: string) {
  const j = hop(cur, next);
  console.log(label, j ?? 'NO');
  if (!j) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}

console.log('\n=== construct 14->15 ===');
// Add k2 Pu
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = A.slice();
  n.splice(i, 0, 'k_2 \\Pu');
  go(join(n), 'add k2 Pu');
}
// Add k2 nPc
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('k_2 \\Pu'));
  const n = A.slice();
  n.splice(i, 0, 'k_2 \\nPc r_10');
  go(join(n), 'add k2 nPc');
}
// Dup IsCpo via soft add nPc/Pu then fold
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = A.slice();
  n.splice(i + 1, 0, 'i \\nPc r_10', 'r_10 \\Pu');
  if (go(join(n), 'soft add i nPc r Pu')) {
    const B = split(cur);
    // find and fold
    const iNpc = B.findIndex((x) => kk(x) === kk('i \\nPc r_10'));
    const iPu = B.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    console.log('fold positions', iNpc, iPu);
    if (iNpc >= 0 && iPu === iNpc + 1) {
      const n2 = B.slice();
      n2.splice(iNpc, 2, 'IsCpo(i;r_10)');
      go(join(n2), 'fold IsCpo');
    } else if (iNpc >= 0 && iPu >= 0) {
      // bubble together
      let g = 0;
      let c = cur;
      while (g++ < 10) {
        const X = split(c);
        const a = X.findIndex((x) => kk(x) === kk('i \\nPc r_10'));
        const b = X.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
        if (a < 0 || b < 0) break;
        if (Math.abs(a - b) === 1) {
          const lo = Math.min(a, b);
          const n2 = X.slice();
          n2.splice(lo, 2, 'IsCpo(i;r_10)');
          go(join(n2), 'fold after bubble');
          break;
        }
        if (a < b) {
          const n2 = X.slice();
          [n2[a], n2[a + 1]] = [n2[a + 1]!, n2[a]!];
          if (!go(join(n2), 'bubble nPc')) break;
          c = cur;
        } else {
          const n2 = X.slice();
          [n2[a - 1], n2[a]] = [n2[a]!, n2[a - 1]!];
          if (!go(join(n2), 'bubble nPc L')) break;
          c = cur;
        }
      }
    }
  }
}

console.log('cur==R?', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  // greedy reorder
  const A = split(cur);
  const B = split(R);
  console.log('ms same?', A.length === B.length);
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(k);
  console.log('drop', drop, 'add', add);
  console.log('cur', split(cur).map(kk).join(' ; '));
  console.log('R  ', split(R).map(kk).join(' ; '));
}

// Also: can we add all three in one soft hop?
console.log(
  '\none soft hop L-> almost R multiset',
  hop(
    L,
    fp(
      join([
        ...split(L).slice(0, 11),
        'k_1 \\Pu',
        'i \\Pnm j',
        'IsCpo(i;r_10)',
        'k_2 \\nPc r_10',
        'k_2 \\Pu',
        ...split(L).slice(12),
      ])
    )
  )
);
