/**
 * 111 via rcpo-8: form Cpo|rOn|Is then hop Is left past Cpo.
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
    // rcpo-8 both ways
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
      if (
        m2 &&
        (kk(A[i]!) === kk(`Cpo(${m2[2]})`) || kk(A[i]!) === kk(`Cpo( ${m2[2]})`)) &&
        kk(A[i + 1]!) === kk(`${m2[2]} \\On`)
      ) {
        const want = pos.get(kk(A[i + 2]!))?.[used.get(kk(A[i + 2]!)) || 0];
        if (want != null && want < i + 2) {
          const n = A.slice();
          n.splice(i, 3, A[i + 2]!, A[i]!, A[i + 1]!);
          if (just(thm, cur, join(n), hyp)) {
            path.push(fp(join(n)));
            console.log('rcpo8rev hop');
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

// Get to phaseA state: nPc|Cpo|Is|...|On
{
  const A = split(path[0]!);
  const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n = A.slice();
  n.splice(is, 1, '\\sim', 'r_10 \\Pu');
  go(path, join(n), 'drop1');
}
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
    const n = parts.slice();
    [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
    if (just(thm, path[path.length - 1]!, join(n), hyp)) {
      go(path, join(n), 'Pu←');
      continue;
    }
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
console.log('phaseA', split(path[path.length - 1]!).map(kk).join(' | '));

// Form Cpo|On|Is: bubble r_10 On left past i_1 nPc, r_10 nPc, and Is?
// Current: Cpo | Is | i_1 nPc | r_10 nPc | r_10 On
// Option1: bubble On left to after Cpo — must pass Is
console.log('\n--- try On left to Cpo ---');
{
  let guard = 0;
  while (guard++ < 20) {
    const parts = split(path[path.length - 1]!);
    const cpo = parts.findIndex((x) => kk(x) === kk('Cpo( r_10)') || kk(x) === kk('Cpo(r_10)'));
    const on = parts.findIndex((x) => kk(x) === kk('r_10 \\On'));
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    console.log('cpo', cpo, 'on', on, 'is', is);
    if (cpo >= 0 && on === cpo + 1 && is === cpo + 2) {
      console.log('Cpo|On|Is ready!');
      const n = parts.slice();
      n.splice(cpo, 3, parts[is]!, parts[cpo]!, parts[on]!);
      go(path, join(n), 'rcpo8rev');
      break;
    }
    if (on < 0 || on === 0) break;
    // bubble On left
    const n = parts.slice();
    [n[on - 1], n[on]] = [n[on]!, n[on - 1]!];
    if (!go(path, join(n), `On←${kk(parts[on - 1]!)}`)) {
      // try bubble Is right past On instead to get Is|On then use rcpo-8 fwd differently
      console.log('On blocked');
      break;
    }
  }
}

console.log('after On attempt', split(path[path.length - 1]!).map(kk).join(' | '));

// Alt: bubble Is right to just before On, then bubble Cpo right to before On
console.log('\n--- alt: Is→ to On, Cpo→ to form Cpo|On|Is? wait ---');
// Actually want Cpo|On|Is. From Cpo|Is|nPcs|On:
// Move Is right to On: Cpo|nPcs|Is|On — then need On left of Is and Cpo next...
// Move Is right past nPcs to before On, then swap to On|Is? then Cpo...

{
  // reset from phaseA by checking if we still have Is after Cpo
  const parts = split(path[path.length - 1]!);
  if (!parts.some((x) => kk(x) === kk('IsCpo(i_1;r_10)'))) {
    console.log('no Is — abort alt');
  } else {
    // Bubble Is right until before r_10 On
    for (let g = 0; g < 10; g++) {
      const p = split(path[path.length - 1]!);
      const is = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      const on = p.findIndex((x) => kk(x) === kk('r_10 \\On'));
      if (is === on - 1) break;
      if (is < 0 || is >= on) break;
      const n = p.slice();
      [n[is], n[is + 1]] = [n[is + 1]!, n[is]!];
      if (!go(path, join(n), `Is→${kk(p[is + 1]!)}`)) break;
    }
    console.log('Is near On', split(path[path.length - 1]!).map(kk).join(' | '));
    // Try Is|On → via nothing; form Cpo|On|Is by moving Cpo right
    for (let g = 0; g < 15; g++) {
      const p = split(path[path.length - 1]!);
      const cpo = p.findIndex((x) => kk(x) === kk('Cpo( r_10)') || kk(x) === kk('Cpo(r_10)'));
      const on = p.findIndex((x) => kk(x) === kk('r_10 \\On'));
      const is = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      if (cpo === on - 1 && is === on + 1) {
        // Cpo|On|Is — but Is is after On. Need Is after On... Cpo|On|Is means is === on+1 and cpo === on-1. Yes!
        console.log('ready Cpo|On|Is');
        const n = p.slice();
        n.splice(cpo, 3, p[is]!, p[cpo]!, p[on]!);
        go(path, join(n), 'rcpo8rev');
        break;
      }
      if (cpo === on - 1 && is === on - 2) {
        // Is|Cpo|On — forward rcpo-8 would move Is right; we want left
        console.log('have Is|Cpo|On');
        break;
      }
      // bubble Cpo right toward On
      if (cpo < on - 1) {
        const n = p.slice();
        [n[cpo], n[cpo + 1]] = [n[cpo + 1]!, n[cpo]!];
        if (!go(path, join(n), `Cpo→${kk(p[cpo + 1]!)}`)) break;
        continue;
      }
      // if Is is between Cpo and On, move Is right past On first
      if (cpo < is && is < on) {
        const n = p.slice();
        [n[is], n[is + 1]] = [n[is + 1]!, n[is]!];
        if (!go(path, join(n), `Is→`)) break;
        continue;
      }
      console.log('stuck arranging', { cpo, on, is });
      break;
    }
  }
}

console.log('pre-greedy', split(path[path.length - 1]!).map(kk).join(' | '));
console.log('greedy', greedyTo(path, target));
console.log('MATCH', path[path.length - 1] === target);
