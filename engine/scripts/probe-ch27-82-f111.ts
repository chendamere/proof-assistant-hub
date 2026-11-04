/**
 * Finish 111: after Is drop, bubble r_10 Pu left to ∼, restore, greedy.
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
    for (let i = 0; i + 2 < A.length; i++) {
      const m = A[i]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (m && kk(A[i + 1]!) === kk(`Cpo(${m[2]})`) && kk(A[i + 2]!) === kk(`${m[2]} \\On`)) {
        const want = pos.get(kk(A[i]!))?.[used.get(kk(A[i]!)) || 0];
        if (want != null && want > i) {
          const n = A.slice();
          n.splice(i, 3, A[i + 1]!, A[i + 2]!, A[i]!);
          if (just(thm, cur, join(n), hyp)) {
            path.push(fp(join(n)));
            swapped = true;
            break;
          }
        }
      }
      const m2 = A[i + 2]?.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (m2 && kk(A[i]!) === kk(`Cpo(${m2[2]})`) && kk(A[i + 1]!) === kk(`${m2[2]} \\On`)) {
        const want = pos.get(kk(A[i + 2]!))?.[used.get(kk(A[i + 2]!)) || 0];
        if (want != null && want < i + 2) {
          const n = A.slice();
          n.splice(i, 3, A[i + 2]!, A[i]!, A[i + 1]!);
          if (just(thm, cur, join(n), hyp)) {
            path.push(fp(join(n)));
            swapped = true;
            break;
          }
        }
      }
    }
    if (swapped) continue;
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

// drop Is
{
  const A = split(path[0]!);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(is, 1, '\\sim', 'r_10 \\Pu');
  go(path, join(n), 'drop Is');
}

// Get to: same as target but Is→∼,r10Pu — first greedy partial then manual Pu past nPc/Cpo
{
  const T = split(target);
  const ti = T.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  T.splice(ti, 1, '\\sim', 'r_10 \\Pu');
  greedyTo(path, join(T));
}

// Manual: bubble r_10 Pu left to sit right after ∼
while (true) {
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('∼ at', s, 'Pu at', pu, 'left', pu > 0 ? kk(parts[pu - 1]!) : '-');
  if (s < 0 || pu < 0) break;
  if (pu === s + 1) {
    console.log('parked ∼|Pu');
    break;
  }
  if (pu > s) {
    const n = parts.slice();
    [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
    if (!go(path, join(n), `Pu←${kk(parts[pu - 1]!)}`)) {
      // try swap ∼ right toward Pu
      if (s + 1 < pu) {
        const n2 = parts.slice();
        [n2[s], n2[s + 1]] = [n2[s + 1]!, n2[s]!];
        if (!go(path, join(n2), `∼→${kk(parts[s + 1]!)}`)) break;
        continue;
      }
      break;
    }
  } else {
    const n = parts.slice();
    [n[pu], n[pu + 1]] = [n[pu + 1]!, n[pu]!];
    if (!go(path, join(n), `Pu→`)) break;
  }
}

{
  const parts = split(path[path.length - 1]!);
  const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
  if (s >= 0 && kk(parts[s + 1]!) === kk('r_10 \\Pu')) {
    const n = parts.slice();
    n.splice(s, 2, 'IsCpo(i_1;r_10)');
    go(path, join(n), 'restore Is');
  }
}

console.log('greedy→112', greedyTo(path, target));
console.log('MATCH', path[path.length - 1] === target, 'len', path.length);
console.log('final', split(path[path.length - 1]!).map(kk).join(' | '));
console.log('want ', split(target).map(kk).join(' | '));
