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
  return just(80, a, b, null);
}

/** Cheap: only try adjacent swaps; cache results. Cache key = fp(a)+'|'+fp(b) */
const cache = new Map<string, string | null>();
function hopC(a: string, b: string) {
  const k = fp(a) + '||' + fp(b);
  if (cache.has(k)) return cache.get(k)!;
  const j = hop(a, b);
  cache.set(k, j);
  return j;
}

const steps = stepsFor(80, 'base');
const start = fp(steps[0]!);
const target = fp(steps[1]!);

// BFS with caching — limit depth
const q: string[] = [start];
const prev = new Map<string, string | null>([[start, null]]);
let nodes = 0;
const t0 = Date.now();
let found = false;
while (q.length && nodes < 3000) {
  const cur = q.shift()!;
  nodes++;
  if (cur === target) {
    found = true;
    break;
  }
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const next = fp(join(n));
    if (prev.has(next)) continue;
    if (!hopC(cur, next)) continue;
    prev.set(next, cur);
    q.push(next);
  }
}
console.log({ nodes, ms: Date.now() - t0, found, q: q.length, cache: cache.size });
if (found) {
  let len = 0;
  let x: string | null = target;
  while (x && x !== start) {
    len++;
    x = prev.get(x)!;
  }
  console.log('path length', len);
}

// Also: which pairs of token-types can ever adjacent-swap from start neighborhood exploration?
const canSwap = new Map<string, boolean>();
for (const [a, b] of [...cache.entries()].filter(([, v]) => v)) {
  void a;
  void b;
}
// recount from explored states
const pairOk = new Set<string>();
const pairFail = new Set<string>();
for (const state of prev.keys()) {
  const A = split(state);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const next = join(n);
    const key = kk(A[i]!) + ' <-> ' + kk(A[i + 1]!);
    const j = hopC(state, next);
    if (j) pairOk.add(key);
    else pairFail.add(key);
  }
}
console.log('\nOK pairs:');
for (const p of [...pairOk].sort()) console.log(' ', p);
console.log('\nFAIL-only pairs:');
for (const p of [...pairFail].sort()) if (!pairOk.has(p)) console.log(' ', p);
