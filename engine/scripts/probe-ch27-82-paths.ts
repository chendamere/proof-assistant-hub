/**
 * Build verified mid-paths for fails 111, 115→125, 124.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor, checkPath } from './ch27-lab';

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

function go(path: string[], next: string, label: string): boolean {
  const cur = path[path.length - 1]!;
  const h = just(thm, cur, next, hyp);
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
        const u = used.get(kk(A[i]!)) ?? 0;
        const want = pos.get(kk(A[i]!))?.[u];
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
        const u = used.get(kk(A[i + 2]!)) ?? 0;
        const want = pos.get(kk(A[i + 2]!))?.[u];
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
      console.log('greedy stuck', guard);
      console.log('cur', split(cur).map(kk).join(' | '));
      console.log('tgt', split(target).map(kk).join(' | '));
      return false;
    }
  }
  return path[path.length - 1] === fp(target);
}

console.log('======== 115 → 125 via add Pus / reorder / drop ========');
{
  const path = [steps[115]!];
  // Target 116 order with Pus — first add Pus via rcpo-3, then greedy to 116
  const A = split(path[0]!);
  const is1 = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const n1 = A.slice();
  n1.splice(is1 + 1, 0, 'r_10 \\Pu');
  go(path, join(n1), 'add r10Pu');
  const A2 = split(path[path.length - 1]!);
  const is2 = A2.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
  const n2 = A2.slice();
  n2.splice(is2 + 1, 0, 'r_20 \\Pu');
  go(path, join(n2), 'add r20Pu');
  console.log('greedy→116', greedyTo(path, steps[116]!));
  console.log('at116', path[path.length - 1] === steps[116]!);

  // Continue through existing 117..123 if they check, else rebuild to 124
  for (let i = 116; i < 124; i++) {
    const ok = just(thm, steps[i]!, steps[i + 1]!, hyp);
    console.log(`step ${i}->${i + 1}`, ok ?? 'FAIL');
  }

  // From 124 drop Pus
  const p124 = [steps[124]!];
  // bubble r_10 Pu left to IsCpo(i_1)
  while (true) {
    const parts = split(p124[p124.length - 1]!);
    const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const isi = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    if (pu === isi + 1) break;
    if (pu < 0 || pu === 0) {
      console.log('cannot park r10');
      break;
    }
    const n = parts.slice();
    [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
    if (!go(p124, join(n), 'r10Pu←')) break;
  }
  // drop r_10 Pu
  {
    const parts = split(p124[p124.length - 1]!);
    const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const n = parts.slice();
    n.splice(pu, 1);
    go(p124, join(n), 'drop r10Pu');
  }
  // bubble r_20 Pu to IsCpo(i_2)
  while (true) {
    const parts = split(p124[p124.length - 1]!);
    const pu = parts.findIndex((x) => kk(x) === kk('r_20 \\Pu'));
    const isi = parts.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_20)'));
    if (pu < 0) break;
    if (pu === isi + 1) break;
    if (pu < isi) {
      // bubble Pu right
      const n = parts.slice();
      [n[pu], n[pu + 1]] = [n[pu + 1]!, n[pu]!];
      if (!go(p124, join(n), 'r20Pu→')) break;
    } else {
      const n = parts.slice();
      [n[pu - 1], n[pu]] = [n[pu]!, n[pu - 1]!];
      if (!go(p124, join(n), 'r20Pu←')) break;
    }
  }
  {
    const parts = split(p124[p124.length - 1]!);
    const pu = parts.findIndex((x) => kk(x) === kk('r_20 \\Pu'));
    if (pu >= 0) {
      const n = parts.slice();
      n.splice(pu, 1);
      go(p124, join(n), 'drop r20Pu');
    }
  }
  console.log('greedy→125', greedyTo(p124, steps[125]!));
  console.log('path124 len', p124.length, 'match', p124[p124.length - 1] === steps[125]!);
}

console.log('\n======== 111 → 112 ========');
{
  const path = [steps[111]!];
  const target = steps[112]!;
  // Move i_2 nPc left past IsCpo by first swapping Is right of npc? 
  // Or: swap IsCpo left using rcpo-8 after gathering Cpo,rOn next to Is on the left

  // Strategy: bubble i_2 nPc left until just after IsCpo(i_2)
  // But it gets stuck on IsCpo(i_1). So first move IsCpo(i_1) right past i_2 nPc? 
  // Or move IsCpo(i_1) left past r_10 nPc barrier first.

  // Try: gather Cpo(r_10)|r_10 On immediately before IsCpo, then reverse-rcpo8 hop left repeatedly
  let cur = path[0]!;
  // First bubble Is left as far as soft allows
  for (let g = 0; g < 30; g++) {
    const parts = split(cur);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    if (is <= 0) break;
    // If Cpo(r_10)|r_10 On are immediately before Is, try reverse rcpo-8 to hop further? 
    // reverse: Cpo|On|Is → Is|Cpo|On moves Is left by 2
    if (
      is >= 2 &&
      (kk(parts[is - 2]!) === kk('Cpo( r_10)') || kk(parts[is - 2]!) === kk('Cpo(r_10)')) &&
      kk(parts[is - 1]!) === kk('r_10 \\On')
    ) {
      const n = parts.slice();
      n.splice(is - 2, 3, parts[is]!, parts[is - 2]!, parts[is - 1]!);
      if (go(path, join(n), 'rcpo8rev')) {
        cur = path[path.length - 1]!;
        continue;
      }
    }
    // try adjacent left swap
    const n = parts.slice();
    [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
    if (go(path, join(n), `Is←${kk(parts[is - 1]!)}`)) {
      cur = path[path.length - 1]!;
      continue;
    }
    console.log('Is stuck at', is, 'before', kk(parts[is - 1]!));
    break;
  }

  // Move Cpo(r_10)|r_10 On right next to IsCpo then hop
  for (let g = 0; g < 40; g++) {
    const parts = split(path[path.length - 1]!);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const cpo = parts.findIndex((x) => kk(x) === kk('Cpo( r_10)') || kk(x) === kk('Cpo(r_10)'));
    const on = parts.findIndex((x) => kk(x) === kk('r_10 \\On'));
    if (cpo < 0 || on < 0) break;
    if (cpo === is - 2 && on === is - 1) {
      console.log('Cpo|On|Is ready');
      const n = parts.slice();
      n.splice(cpo, 3, parts[is]!, parts[cpo]!, parts[on]!);
      go(path, join(n), 'hop Is left via rcpo8');
      break;
    }
    // bubble Cpo toward Is
    if (cpo < is - 2) {
      const n = parts.slice();
      [n[cpo], n[cpo + 1]] = [n[cpo + 1]!, n[cpo]!];
      if (!go(path, join(n), 'Cpo→')) break;
      continue;
    }
    if (on < is - 1 && on > cpo) {
      const n = parts.slice();
      [n[on], n[on + 1]] = [n[on + 1]!, n[on]!];
      if (!go(path, join(n), 'On→')) break;
      continue;
    }
    console.log('Cpo/On positions', cpo, on, 'Is', is);
    break;
  }

  console.log('before greedy', split(path[path.length - 1]!).map(kk).join(' | '));
  console.log('greedy→112', greedyTo(path, target));
  console.log('match111', path[path.length - 1] === target, 'len', path.length);

  // Also try: from 111, first swap i_2 nPc left of Is by moving Is right of npc then npc left
  console.log('\n--- alt: Is past npc then npc left ---');
  {
    const p2 = [steps[111]!];
    // bubble Is left a bit then...
    // From original: IsCpo | i_2 nPc | Rcpo — swap Is right past npc? that's wrong direction
    // Swap npc left past Is:
    const parts = split(p2[0]!);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const npc = parts.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
    console.log('is', is, 'npc', npc, 'adj', npc === is + 1);
    if (npc === is + 1) {
      const n = parts.slice();
      [n[is], n[npc]] = [n[npc]!, n[is]!];
      go(p2, join(n), 'npc past Is');
    }
    // then bubble npc left
    for (let g = 0; g < 25; g++) {
      const p = split(p2[p2.length - 1]!);
      const j = p.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
      if (j <= 2) break;
      const n = p.slice();
      [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
      if (!go(p2, join(n), `npc←${kk(p[j - 1]!)}`)) break;
    }
    // then bubble Is left
    for (let g = 0; g < 25; g++) {
      const p = split(p2[p2.length - 1]!);
      const j = p.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      const want = split(target).findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
      if (j <= want) break;
      const n = p.slice();
      [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
      if (!go(p2, join(n), `Is←${kk(p[j - 1]!)}`)) break;
    }
    console.log('alt state', split(p2[p2.length - 1]!).map(kk).join(' | '));
    console.log('alt greedy', greedyTo(p2, target));
  }
}
