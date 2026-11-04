/**
 * 111 final: get to nPc|Cpo|Is, soft past Cpo, drop-hop past nPc.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then').map(fp);

function go(path: string[], next: string, label: string) {
  const h = just(thm, path[path.length - 1]!, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  path.push(fp(next));
  return true;
}

function greedyTo(path: string[], target: string, max = 400): boolean {
  let guard = 0;
  while (guard++ < max && path[path.length - 1] !== fp(target)) {
    const cur = path[path.length - 1]!;
    const A = split(cur);
    const B = split(target);
    const pos = new Map<string, number[]>();
    B.forEach((g, i) => {
      const k = kk(g);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!),
        k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) || 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) || 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (!just(thm, cur, join(n), hyp)) continue;
      path.push(fp(join(n)));
      swapped = true;
      break;
    }
    if (!swapped) {
      console.log('greedy stuck');
      console.log('cur', split(cur).map(kk).join(' | '));
      console.log('tgt', split(target).map(kk).join(' | '));
      return false;
    }
  }
  return path[path.length - 1] === fp(target);
}

const path = [steps[111]!];
const target = steps[112]!;

// === Phase A: same as f111 — drop Is, move ∼ to Pu, restore → nPc|Cpo|Is ===
{
  const A = split(path[0]!);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(is, 1, '\\sim', 'r_10 \\Pu');
  go(path, join(n), 'drop1');
}
// greedy toward target-with-∼|Pu then manual ∼→ to Pu
{
  const T = split(target);
  const ti = T.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  T.splice(ti, 1, '\\sim', 'r_10 \\Pu');
  greedyTo(path, join(T));
}
while (true) {
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (s < 0 || pu < 0 || pu === s + 1) break;
  if (pu > s) {
    // try Pu left
    const n = parts.slice();
    [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
    if (just(thm, path[path.length - 1]!, join(n), hyp)) {
      go(path, join(n), 'Pu←');
      continue;
    }
    // ∼ right
    const n2 = parts.slice();
    [n2[s], n2[s + 1]] = [n2[s + 1]!, n2[s]!];
    if (!go(path, join(n2), '∼→')) break;
  } else break;
}
{
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  if (s >= 0 && kk(parts[s + 1]!) === kk('r_10 \\Pu')) {
    const n = parts.slice();
    n.splice(s, 2, 'IsCpo(i_1;r_10)');
    go(path, join(n), 'restore1');
  }
}
console.log('after phaseA', split(path[path.length - 1]!).map(kk).join(' | '));
// expect: ... r_10 nPc | Cpo(r_10) | IsCpo | i_1 nPc | ...

// === Phase B: soft Is past Cpo ===
{
  const parts = split(path[path.length - 1]!);
  const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  console.log('before Is', kk(parts[is - 1]!), kk(parts[is - 2]!));
  const n = parts.slice();
  [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
  go(path, join(n), `Is←${kk(parts[is - 1]!)}`);
}
console.log('after soft Cpo', split(path[path.length - 1]!).map(kk).join(' | '));
// expect: ... r_10 nPc | IsCpo | Cpo | ...

// === Phase C: drop hop past nPc ===
{
  const A = split(path[path.length - 1]!);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(is, 1, '\\sim', 'r_10 \\Pu');
  go(path, join(n), 'drop2');
}
// now: nPc | ∼ | Pu | Cpo — move ∼ left past nPc, keep Pu adjacent
{
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  console.log('around ∼', parts.slice(s - 1, s + 3).map(kk));
  // ∼←nPc
  const n = parts.slice();
  [n[s - 1], n[s]] = [n[s]!, n[s - 1]!];
  go(path, join(n), '∼←nPc');
}
// now ∼ | nPc | Pu | Cpo — Pu past nPc
{
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  // should be ∼|nPc|Pu
  const n = parts.slice();
  [n[s + 1], n[s + 2]] = [n[s + 2]!, n[s + 1]!];
  go(path, join(n), 'Pu past nPc');
}
{
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  if (kk(parts[s + 1]!) === kk('r_10 \\Pu')) {
    const n = parts.slice();
    n.splice(s, 2, 'IsCpo(i_1;r_10)');
    go(path, join(n), 'restore2');
  }
}
console.log('after phaseC', split(path[path.length - 1]!).map(kk).join(' | '));
console.log('greedy', greedyTo(path, target));
console.log('MATCH', path[path.length - 1] === target, 'len', path.length);
