/**
 * 111: double Is-drop to get past nPc|Cpo barrier.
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
    if (!swapped) return false;
  }
  return path[path.length - 1] === fp(target);
}

/** Drop IsCpo(i_1), bubble ∼ left until before blockers, park ∼|Pu, restore. */
function isHopLeft(path: string[], pastCount: number) {
  // drop
  {
    const A = split(path[path.length - 1]!);
    const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = A.slice();
    n.splice(is, 1, '\\sim', 'r_10 \\Pu');
    if (!go(path, join(n), 'drop Is')) return false;
  }
  // move ∼ left `pastCount` times (or until can't), keeping Pu adjacent when possible
  for (let k = 0; k < pastCount; k++) {
    const parts = split(path[path.length - 1]!);
    const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
    // ensure Pu right after ∼
    if (s >= 0 && kk(parts[s + 1]!) !== kk('r_10 \\Pu')) {
      // bubble Pu to ∼ first
      const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
      if (pu > s + 1) {
        const n = parts.slice();
        [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
        if (!go(path, join(n), 'Pu←')) return false;
        k--;
        continue;
      }
    }
    const p2 = split(path[path.length - 1]!);
    const s2 = p2.findIndex((x) => kk(x) === kk('\\sim'));
    if (s2 <= 0) break;
    // move ∼|Pu pair left as a unit if Pu adjacent
    if (kk(p2[s2 + 1]!) === kk('r_10 \\Pu')) {
      const n = p2.slice();
      // swap ∼ with left, then Pu follows... actually swap left with ∼: X|∼|Pu → ∼|X|Pu then ∼|Pu|X
      [n[s2 - 1], n[s2]] = [n[s2]!, n[s2 - 1]!];
      if (!go(path, join(n), `∼←${kk(p2[s2 - 1]!)}`)) return false;
      // now ∼|X|Pu — swap X|Pu → Pu|X
      const p3 = split(path[path.length - 1]!);
      const s3 = p3.findIndex((x) => kk(x) === kk('\\sim'));
      if (kk(p3[s3 + 2]!) === kk('r_10 \\Pu')) {
        const n3 = p3.slice();
        [n3[s3 + 1], n3[s3 + 2]] = [n3[s3 + 2]!, n3[s3 + 1]!];
        if (!go(path, join(n3), 'Pu past X')) return false;
      }
    } else {
      const n = p2.slice();
      [n[s2 - 1], n[s2]] = [n[s2]!, n[s2 - 1]!];
      if (!go(path, join(n), `∼←`)) return false;
    }
  }
  // park ∼|Pu and restore
  for (let g = 0; g < 20; g++) {
    const parts = split(path[path.length - 1]!);
    const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
    const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (s >= 0 && pu === s + 1) break;
    if (pu > s + 1) {
      const n = parts.slice();
      [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
      if (!go(path, join(n), 'Pu←park')) return false;
    } else if (s >= 0 && pu < s) {
      const n = parts.slice();
      [n[pu], n[pu + 1]] = [n[pu + 1]!, n[pu]!];
      if (!go(path, join(n), 'Pu→park')) return false;
    } else break;
  }
  {
    const parts = split(path[path.length - 1]!);
    const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
    if (s >= 0 && kk(parts[s + 1]!) === kk('r_10 \\Pu')) {
      const n = parts.slice();
      n.splice(s, 2, 'IsCpo(i_1;r_10)');
      return go(path, join(n), 'restore Is');
    }
  }
  return false;
}

const path = [steps[111]!];
const target = steps[112]!;

// First hop: get Is past the trailing Ons/Cpo(r_20) region into the mid (like before)
// From original, Is is near end. Drop and move ∼ left past: i_2 nPc, Ons, Cpo(r_20) — about 5 steps
// Actually easier: reuse previous approach then second hop past nPc|Cpo

// Phase 1: bubble Is left soft until stuck, then hop past remaining via drop
for (let g = 0; g < 10; g++) {
  const p = split(path[path.length - 1]!);
  const is = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = p.slice();
  [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
  if (!just(thm, path[path.length - 1]!, join(n), hyp)) break;
  go(path, join(n), `soft←${kk(p[is - 1]!)}`);
}

console.log('before hop1', split(path[path.length - 1]!).map(kk).join(' | '));
// Hop past 2: r_10 nPc and Cpo? Currently stuck on r_10 nPc with Cpo|On|i_1 nPc|r_10 nPc before Is
// Count how many to pass to reach target position
{
  const cur = split(path[path.length - 1]!);
  const is = cur.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const want = split(target).findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  console.log('Is at', is, 'want', want, 'need hop', is - want);
  isHopLeft(path, is - want);
}

console.log('after hop', split(path[path.length - 1]!).map(kk).join(' | '));
console.log('greedy', greedyTo(path, target));
console.log('MATCH', path[path.length - 1] === target);

// If not matched, try one more hop of remaining distance
if (path[path.length - 1] !== target) {
  const cur = split(path[path.length - 1]!);
  const is = cur.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const want = split(target).findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  console.log('still Is at', is, 'want', want);
  if (is > want) {
    isHopLeft(path, is - want);
    console.log('greedy2', greedyTo(path, target));
    console.log('MATCH2', path[path.length - 1] === target);
  }
  console.log('final', split(path[path.length - 1]!).map(kk).join(' | '));
  console.log('want ', split(target).map(kk).join(' | '));
}
