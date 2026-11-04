import { just, fingerprint, stepsFor, ensure } from './ch24-lab';

function topItems(e: string): string[] {
  const body = ensure(e);
  const items: string[] = [];
  let depth = 0;
  let cur = '';
  for (let i = 1; i < body.length - 1; i++) {
    const c = body[i]!;
    if (c === '{') depth++;
    if (c === '}') depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) items.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) items.push(cur.trim());
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}

function neighbors(expr: string): string[] {
  const items = topItems(expr);
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (e: string) => {
    const f = fingerprint(e);
    if (seen.has(f)) return;
    seen.add(f);
    out.push(ensure(e));
  };
  for (let i = 0; i < items.length - 1; i++) {
    const a = items.slice();
    [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
    add(join(a));
  }
  for (let i = 0; i < items.length; i++) {
    add(join(items.filter((_, j) => j !== i)));
  }
  // move item to other positions
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length; j++) {
      if (i === j) continue;
      const a = items.slice();
      const [x] = a.splice(i, 1);
      a.splice(j, 0, x!);
      add(join(a));
    }
  }
  return out;
}

function bfs(thm: number, A: string, B: string, maxDepth = 3): string[] | null {
  const goal = fingerprint(B);
  const start = ensure(A);
  if (just(thm, start, B)) return [start, ensure(B)];
  type Node = { e: string; path: string[] };
  let frontier: Node[] = [{ e: start, path: [start] }];
  const visited = new Set([fingerprint(start)]);
  for (let d = 0; d < maxDepth; d++) {
    const next: Node[] = [];
    for (const { e, path } of frontier) {
      for (const n of neighbors(e)) {
        if (!just(thm, e, n)) continue;
        const f = fingerprint(n);
        if (visited.has(f)) continue;
        visited.add(f);
        const p = [...path, n];
        if (f === goal || just(thm, n, B)) {
          if (f !== goal) p.push(ensure(B));
          return p;
        }
        next.push({ e: n, path: p });
      }
    }
    frontier = next;
    if (frontier.length > 400) frontier = frontier.slice(0, 400);
  }
  return null;
}

const s = stepsFor(17, 'flat');
const fails = [0, 5, 7, 10, 11, 13, 17];
for (const hop of fails) {
  console.log(`\n==== hop ${hop}`);
  const path = bfs(17, s[hop]!, s[hop + 1]!, hop === 0 || hop === 10 ? 4 : 3);
  if (!path) {
    console.log('NO PATH');
    console.log('A', fingerprint(s[hop]!));
    console.log('B', fingerprint(s[hop + 1]!));
    continue;
  }
  console.log('path len', path.length - 1);
  for (let i = 0; i < path.length - 1; i++) {
    console.log(i, just(17, path[i]!, path[i + 1]!), fingerprint(path[i + 1]!));
  }
}
