/**
 * Drop IsCpo via rcpo-3 (→ ∼, r Pu), reorder, restore — past Pc barrier.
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

console.log('=== 115→116 via IsCpo drop/restore ===');
{
  const path = [steps[115]!];
  // add both Pus
  {
    const A = split(path[0]!);
    const is1 = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = A.slice();
    n.splice(is1 + 1, 0, 'r_10 \\Pu');
    go(path, join(n), 'add r10Pu');
  }
  {
    const A = split(path[path.length - 1]!);
    const is2 = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
    const n = A.slice();
    n.splice(is2 + 1, 0, 'r_20 \\Pu');
    go(path, join(n), 'add r20Pu');
  }
  // greedy as far as possible toward 116
  greedyTo(path, steps[116]!);
  console.log('after greedy match?', path[path.length - 1] === steps[116]!);

  if (path[path.length - 1] !== steps[116]!) {
    // Drop IsCpo(i_1): IsCpo → ∼, r_10 Pu
    const A = split(path[path.length - 1]!);
    const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = A.slice();
    n.splice(is, 1, '\\sim', 'r_10 \\Pu');
    go(path, join(n), 'drop Is→∼,r10Pu');

    // Target without IsCpo: 116 with IsCpo replaced by ∼, r_10 Pu (extra)
    // Better: build target = 116 but IsCpo(i_1) → ∼, and one extra r_10 Pu
    const T = split(steps[116]!);
    const ti = T.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    T.splice(ti, 1, '\\sim', 'r_10 \\Pu');
    const tExpr = join(T);
    console.log('greedy to Is-less 116', greedyTo(path, tExpr));

    // Restore: ∼, r_10 Pu → IsCpo (need them adjacent)
    if (path[path.length - 1] === fp(tExpr)) {
      const B = split(path[path.length - 1]!);
      // find ∼ and nearby r_10 Pu
      const sim = B.findIndex((x) => kk(x) === kk('\\sim'));
      // ensure r_10 Pu adjacent after ∼
      let c = path[path.length - 1]!;
      let parts = split(c);
      let s = parts.findIndex((x) => kk(x) === kk('\\sim'));
      // bubble a r_10 Pu next to ∼
      while (true) {
        parts = split(c);
        s = parts.findIndex((x) => kk(x) === kk('\\sim'));
        if (s >= 0 && s + 1 < parts.length && kk(parts[s + 1]!) === kk('r_10 \\Pu')) break;
        // find a r_10 Pu and move toward ∼
        const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
        if (pu < 0 || s < 0) break;
        if (pu > s + 1) {
          const n2 = parts.slice();
          [n2[pu - 1], n2[pu]] = [n2[pu]!, n2[pu - 1]!];
          if (!go(path, join(n2), 'Pu←to∼')) break;
          c = path[path.length - 1]!;
        } else if (pu < s) {
          const n2 = parts.slice();
          [n2[pu], n2[pu + 1]] = [n2[pu + 1]!, n2[pu]!];
          if (!go(path, join(n2), 'Pu→to∼')) break;
          c = path[path.length - 1]!;
        } else break;
      }
      parts = split(path[path.length - 1]!);
      s = parts.findIndex((x) => kk(x) === kk('\\sim'));
      if (s >= 0 && kk(parts[s + 1]!) === kk('r_10 \\Pu')) {
        const n2 = parts.slice();
        n2.splice(s, 2, 'IsCpo(i_1;r_10)');
        go(path, join(n2), 'restore Is from ∼,Pu');
      }
      console.log('greedy→116', greedyTo(path, steps[116]!));
      console.log('MATCH 116', path[path.length - 1] === steps[116]!, 'len', path.length);
    }
  }
}

console.log('\n=== 111→112 via IsCpo drop/restore ===');
{
  const path = [steps[111]!];
  const target = steps[112]!;
  // Drop IsCpo(i_1) → ∼, r_10 Pu (introduces Pu we don't want in final — must restore)
  {
    const A = split(path[0]!);
    const is = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = A.slice();
    n.splice(is, 1, '\\sim', 'r_10 \\Pu');
    go(path, join(n), 'drop Is');
  }
  // Target: 112 with IsCpo → ∼, r_10 Pu
  const T = split(target);
  const ti = T.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  T.splice(ti, 1, '\\sim', 'r_10 \\Pu');
  console.log('greedy Is-less', greedyTo(path, join(T)));
  if (path[path.length - 1] === fp(join(T))) {
    // park ∼|r_10 Pu and restore
    let c = path[path.length - 1]!;
    for (let g = 0; g < 30; g++) {
      const parts = split(c);
      const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
      if (s >= 0 && kk(parts[s + 1]!) === kk('r_10 \\Pu')) break;
      const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
      if (pu < 0 || s < 0) break;
      if (pu > s + 1) {
        const n = parts.slice();
        [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
        if (!go(path, join(n), 'Pu←')) break;
      } else if (pu < s) {
        const n = parts.slice();
        [n[pu], n[pu + 1]] = [n[pu + 1]!, n[pu]!];
        if (!go(path, join(n), 'Pu→')) break;
      } else break;
      c = path[path.length - 1]!;
    }
    const parts = split(path[path.length - 1]!);
    const s = parts.findIndex((x) => kk(x) === kk('\\sim'));
    if (s >= 0 && kk(parts[s + 1]!) === kk('r_10 \\Pu')) {
      const n = parts.slice();
      n.splice(s, 2, 'IsCpo(i_1;r_10)');
      go(path, join(n), 'restore Is');
    }
    console.log('greedy→112', greedyTo(path, target));
    console.log('MATCH 112', path[path.length - 1] === target, 'len', path.length);
  } else {
    // maybe greedy stuck without Is — show state
    console.log('final', split(path[path.length - 1]!).map(kk).join(' | '));
  }
}
