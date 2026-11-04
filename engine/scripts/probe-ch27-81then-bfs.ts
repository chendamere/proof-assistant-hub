import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}

const thm = 81;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then', 0).map(fp);
const L = steps[33]!,
  R = steps[34]!;

// BFS adjacent hops
const seen = new Set<string>([fp(L)]);
const q: { e: string; path: string[] }[] = [{ e: L, path: [] }];
let found: string[] | null = null;
for (let iter = 0; iter < 5000 && q.length && !found; iter++) {
  const { e, path } = q.shift()!;
  if (fp(e) === fp(R)) {
    found = path;
    break;
  }
  if (path.length >= 12) continue;
  const A = split(e);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const next = join(n);
    const k = fp(next);
    if (seen.has(k)) continue;
    if (!just(thm, e, next, hyp)) continue;
    seen.add(k);
    q.push({ e: next, path: [...path, k] });
  }
}
console.log('bfs seen', seen.size, 'found', found ? found.length : null);
if (found) {
  console.log('mids', found.length);
  // verify
  let cur = L;
  for (const m of found) {
    console.log(just(thm, cur, m, hyp));
    cur = m;
  }
  console.log('last->R', just(thm, cur, R, hyp));
}
