import { just, ensure, fingerprint as fp, stepsFor } from './ch27-lab';
import { matchesIndependentItemReorder, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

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

// Use ORIGINAL baseline steps (re-extracted) — find reorder fails
const steps = stepsFor(81, 'base');
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!just(81, steps[i]!, steps[i + 1]!, null)) fails.push(i);
}
console.log('fails', fails);

// Focus on first pure-reorder fail
for (const i of fails.slice(0, 3)) {
  const L = steps[i]!,
    R = steps[i + 1]!;
  console.log('\n===', i, '===');
  console.log('ind', matchesIndependentItemReorder(ensure(L), ensure(R)));
  console.log('der', matchesDerivedBbTransition(ensure(L), ensure(R)));
  console.log('just', just(81, L, R, null));
  const A = split(L);
  console.log(A.map(kk).join('|'));
  // bubble Ps or whatever differs
  let cur = L;
  let g = 0;
  while (fp(cur) !== fp(R) && g++ < 30) {
    const X = split(cur);
    const Y = split(R);
    let moved = false;
    for (let j = 0; j + 1 < X.length; j++) {
      const n = X.slice();
      [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
      const next = join(n);
      if (!just(81, cur, next, null)) continue;
      // prefer if reduces position error of first mismatch
      let better = false;
      for (let k = 0; k < Y.length; k++) {
        if (kk(X[k] || '') !== kk(Y[k]!)) {
          // item that belongs at k
          const want = kk(Y[k]!);
          const at = X.findIndex((x) => kk(x) === want);
          const nat = n.findIndex((x) => kk(x) === want);
          if (nat >= 0 && Math.abs(nat - k) < Math.abs(at - k)) better = true;
          break;
        }
      }
      if (!better) continue;
      console.log('swap', j, just(81, cur, next, null));
      cur = next;
      moved = true;
      break;
    }
    if (!moved) {
      // any improving L1
      let best: string | null = null;
      let bestS = 999;
      const sc = (e: string) => {
        const a = split(e).map(kk),
          b = Y.map(kk);
        let s = 0;
        for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) s++;
        return s;
      };
      const base = sc(cur);
      for (let j = 0; j + 1 < X.length; j++) {
        const n = X.slice();
        [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
        const next = join(n);
        if (!just(81, cur, next, null)) continue;
        const s = sc(next);
        if (s < bestS && s < base) {
          bestS = s;
          best = next;
        }
      }
      if (!best) {
        console.log('STUCK', split(cur).map(kk).join('|'));
        break;
      }
      console.log('improve', just(81, cur, best, null));
      cur = best;
    }
  }
  console.log('done', fp(cur) === fp(R));
}
