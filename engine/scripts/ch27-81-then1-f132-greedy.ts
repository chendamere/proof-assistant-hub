import { just, hypFor, stepsFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const GOAL = steps[steps.length - 1]!;

let cur = steps[132]!;
const path: string[] = [cur];

function hop(a: string, b: string) {
  return just(81, a, b, hyp);
}

// Seed known good ops
{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  const nxt = join(n);
  if (!hop(cur, nxt)) throw new Error('drop');
  cur = fp(nxt);
  path.push(cur);
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const nxt = join(n);
  if (!hop(cur, nxt)) throw new Error('rcpo pc');
  cur = fp(nxt);
  path.push(cur);
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const nxt = join(n);
  if (!hop(cur, nxt)) throw new Error('isr1');
  cur = fp(nxt);
  path.push(cur);
}
console.log('seeded', path.length, split(cur).map(kk).join(' | '));

// Greedy: bubble toward GOAL positions
const goalItems = split(GOAL).map(kk);
for (let iter = 0; iter < 200; iter++) {
  if (fp(cur) === fp(GOAL)) {
    console.log('REACHED GOAL in', path.length, 'steps');
    break;
  }
  const A = split(cur);
  const pos = new Map<string, number[]>();
  goalItems.forEach((g, i) => {
    if (!pos.has(g)) pos.set(g, []);
    pos.get(g)!.push(i);
  });
  const used = new Map<string, number>();
  let moved = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (!hop(cur, nxt)) continue;
    cur = fp(nxt);
    path.push(cur);
    moved = true;
    break;
  }
  if (!moved) {
    console.log('stuck at iter', iter, 'path', path.length);
    console.log('cur', split(cur).map(kk).join(' | '));
    console.log('goal', goalItems.join(' | '));
    break;
  }
}
console.log('path len', path.length);
console.log('dumpFails then1', dumpFails(81, 'then', 1));
