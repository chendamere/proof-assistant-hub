/**
 * Move-one-atom-at-a-time connector for thm55 mid-paths.
 * Prefer bubbling a single chosen atom left/right until target order.
 */
import { just, hypFor, fingerprint, ensure, Hyp, stepsFor } from './ch27-lab.ts';

const THM = 55;

function splitItems(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function joinItems(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const fp = fingerprint;

function swapOk(a: string[], i: number, hyp: Hyp): string[] | null {
  if (i < 0 || i + 1 >= a.length) return null;
  if (kk(a[i]!) === kk(a[i + 1]!)) return null;
  const s = a.slice();
  [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
  if (!just(THM, joinItems(a), joinItems(s), hyp)) return null;
  return s;
}

/** Bubble atom at fromIdx toward toIdx via adjacent swaps. */
function bubbleAtom(st: string[], fromIdx: number, toIdx: number, hyp: Hyp): string[][] | null {
  if (fromIdx === toIdx) return [st];
  const path: string[][] = [st];
  let cur = st.slice();
  let i = fromIdx;
  const dir = toIdx > fromIdx ? 1 : -1;
  while (i !== toIdx) {
    const swapAt = dir > 0 ? i : i - 1;
    const nxt = swapOk(cur, swapAt, hyp);
    if (!nxt) return null;
    path.push(nxt);
    cur = nxt;
    i += dir;
  }
  return path;
}

/**
 * Greedy: repeatedly move a misplaced atom one step toward its goal slot.
 * Goal matching by multiset alias (In Ps ~ In Pn treated distinct here).
 */
function gradualReorder(L: string, R: string, hyp: Hyp, maxSteps = 80): string[] | null {
  if (fp(L) === fp(R)) return [];
  if (just(THM, L, R, hyp)) return [];
  let cur = splitItems(L);
  const goal = splitItems(R);
  if (cur.length !== goal.length) return null;
  const path: string[] = [];
  for (let step = 0; step < maxSteps; step++) {
    if (kk(joinItems(cur)) === kk(joinItems(goal))) return path;
    // find first position where cur differs from goal; move the goal atom into place
    let pos = -1;
    for (let i = 0; i < goal.length; i++) {
      if (kk(cur[i]!) !== kk(goal[i]!)) {
        pos = i;
        break;
      }
    }
    if (pos < 0) return path;
    // find where goal[pos] currently sits (first unused occurrence)
    const used = new Array(cur.length).fill(false);
    for (let i = 0; i < pos; i++) {
      for (let j = 0; j < cur.length; j++) {
        if (!used[j] && kk(cur[j]!) === kk(goal[i]!)) {
          used[j] = true;
          break;
        }
      }
    }
    let from = -1;
    for (let j = 0; j < cur.length; j++) {
      if (!used[j] && kk(cur[j]!) === kk(goal[pos]!)) {
        from = j;
        break;
      }
    }
    if (from < 0) return null;
    // bubble from -> pos one adjacent step at a time; take first hop only then re-plan
    const dir = from > pos ? -1 : 1;
    const swapAt = dir > 0 ? from : from - 1;
    const nxt = swapOk(cur, dir > 0 ? from : from - 1, hyp);
    // Actually: swap the atom one step toward pos
    const adj = dir > 0 ? from : from - 1;
    const nxt2 = swapOk(cur, adj, hyp);
    if (!nxt2) {
      // try swapping something else: any adjacent swap that reduces inversions
      let progressed = false;
      for (let i = 0; i + 1 < cur.length; i++) {
        if (kk(cur[i]!) === kk(goal[i]!)) continue;
        const t = swapOk(cur, i, hyp);
        if (!t) continue;
        // accept if more prefix matches
        let before = 0;
        let after = 0;
        for (let k = 0; k < goal.length; k++) {
          if (kk(cur[k]!) === kk(goal[k]!)) before++;
          else break;
        }
        for (let k = 0; k < goal.length; k++) {
          if (kk(t[k]!) === kk(goal[k]!)) after++;
          else break;
        }
        if (after > before || (after === before && i >= pos - 1 && i <= from)) {
          cur = t;
          path.push(joinItems(cur));
          progressed = true;
          break;
        }
      }
      if (!progressed) {
        // last resort: any legal adjacent swap not yet seen recently
        let any = false;
        for (let i = 0; i + 1 < cur.length; i++) {
          const t = swapOk(cur, i, hyp);
          if (!t) continue;
          if (path.length && kk(joinItems(t)) === kk(path[path.length - 1]!)) continue;
          cur = t;
          path.push(joinItems(cur));
          any = true;
          break;
        }
        if (!any) {
          console.log('stuck at', fp(joinItems(cur)), 'want', fp(R));
          return null;
        }
      }
    } else {
      cur = nxt2;
      path.push(joinItems(cur));
    }
  }
  return kk(joinItems(cur)) === kk(joinItems(goal)) ? path : null;
}

function connect(L: string, R: string, hyp: Hyp): string[] {
  if (fp(L) === fp(R)) return [L];
  if (just(THM, L, R, hyp)) return [L, R];
  const mids = gradualReorder(L, R, hyp);
  if (!mids) throw new Error('no reorder\n' + fp(L) + '\n' + fp(R));
  // verify
  const path = [L, ...mids];
  if (fp(path[path.length - 1]!) !== fp(R)) path.push(R);
  for (let i = 0; i < path.length - 1; i++) {
    if (!just(THM, path[i]!, path[i + 1]!, hyp)) {
      throw new Error('verify fail ' + i + '\n' + fp(path[i]!) + '\n' + fp(path[i + 1]!));
    }
  }
  return path;
}

// Test the hard hop
const hyp = hypFor(THM, 0);
const L = ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),';
const R = ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';
console.log('testing hard reorder...');
try {
  const p = connect(L, R, hyp);
  console.log('OK n=', p.length - 1);
  for (const s of p) console.log(' ', fp(s));
} catch (e) {
  console.log('ERR', (e as Error).message);
}

// Also try original TeX hard hops for proof0 then with gradual + specials
console.log('\n=== proof0 then fails with gradual ===');
const steps = stepsFor(THM, 'then', 0);
const fails: number[] = [];
for (let i = 0; i < steps.length - 1; i++) {
  if (!just(THM, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
}
for (const i of fails) {
  console.log(`\n-- ${i}`);
  console.log('L', fp(steps[i]!));
  console.log('R', fp(steps[i + 1]!));
  try {
    const p = connect(steps[i]!, steps[i + 1]!, hyp);
    console.log('REORDER OK mids', p.length - 2);
    for (const s of p.slice(1, -1)) console.log(' MID', fp(s));
  } catch {
    console.log('not pure reorder');
  }
}
