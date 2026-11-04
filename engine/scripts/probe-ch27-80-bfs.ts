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

const steps = stepsFor(80, 'base');
const start = fp(steps[0]!);
const target = fp(steps[1]!);

const q: string[] = [start];
const prev = new Map<string, string | null>([[start, null]]);
const how = new Map<string, string>([[start, 'start']]);
let nodes = 0;
const t0 = Date.now();
while (q.length && nodes < 8000) {
  const cur = q.shift()!;
  nodes++;
  if (cur === target) break;
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const next = fp(join(n));
    if (prev.has(next)) continue;
    const j = hop(cur, next);
    if (!j) continue;
    prev.set(next, cur);
    how.set(next, `swap${i}:${j}`);
    q.push(next);
  }
}
console.log('nodes', nodes, 'ms', Date.now() - t0, 'found', prev.has(target), 'q', q.length);
if (prev.has(target)) {
  const chain: string[] = [];
  let x: string | null = target;
  while (x) {
    chain.push(how.get(x) || '?');
    x = prev.get(x) ?? null;
  }
  chain.reverse();
  console.log('path len', chain.length - 1);
  console.log(chain.join(' -> '));
}
