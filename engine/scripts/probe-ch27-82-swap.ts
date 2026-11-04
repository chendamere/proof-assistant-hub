/**
 * Fast adjacent-swap probe at fail 115 and after dup+partial reorder.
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

function trySwap(label: string, cur: string, i: number) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const h = just(thm, cur, join(n), hyp);
  console.log(label, `${kk(A[i]!)} <-> ${kk(A[i + 1]!)}`, h ?? 'FAIL');
  return h ? fp(join(n)) : null;
}

function tryExpr(label: string, cur: string, next: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  return !!h;
}

console.log('=== FAIL 115 swaps around IsCpo(i_1) ===');
{
  const cur = steps[115]!;
  const A = split(cur);
  console.log(A.map(kk).join(' | '));
  const idx = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  for (let i = Math.max(0, idx - 3); i < Math.min(A.length - 1, idx + 1); i++) trySwap(`s${i}`, cur, i);

  // Can we add r_10 Pu, r_20 Pu somehow?
  for (const cand of [
    // insert Pus before Cpo
    (() => {
      const n = A.slice();
      const c = n.findIndex((x) => kk(x).startsWith('Cpo('));
      n.splice(c, 0, 'r_10 \\Pu', 'r_20 \\Pu');
      return join(n);
    })(),
    // insert after r_10 nPc (last one before Cpo)
    (() => {
      const n = A.slice();
      const c = n.findIndex((x) => kk(x).startsWith('Cpo('));
      n.splice(c, 0, 'r_10 \\Pu', 'r_20 \\Pu');
      return join(n);
    })(),
  ]) {
    tryExpr('add Pus', cur, cand);
  }

  // soft-3 / rcpo-3 style: IsCpo,Cpo,rOn → with Pu?
  // Try null then add?
}

console.log('\n=== FAIL 124 drop Pus (pattern 6) ===');
{
  const cur = steps[124]!;
  const R = steps[125]!;
  const A = split(cur);
  console.log('L', A.map(kk).join(' | '));
  console.log('R', split(R).map(kk).join(' | '));

  // Bubble IsCpo(i_1) next to r_10 Pu
  // Currently: ... IsCpo(i_1) early ... r_10 Pu | r_20 Pu | Cpo | Cpo | Pne | Ons ...
  // Try: move IsCpo(i_1) right until before r_10 Pu
  let cur2 = cur;
  let guard = 0;
  while (guard++ < 40) {
    const parts = split(cur2);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (is < 0 || pu < 0) break;
    if (is === pu - 1) {
      console.log('IsCpo adjacent to r_10 Pu');
      break;
    }
    if (is < pu) {
      // swap IsCpo right
      const n = parts.slice();
      [n[is], n[is + 1]] = [n[is + 1]!, n[is]!];
      if (!just(thm, cur2, join(n), hyp)) {
        console.log('cannot bubble Is right past', kk(parts[is + 1]!));
        // try rcpo-8 if Cpo,rOn next
        break;
      }
      cur2 = fp(join(n));
      console.log('bubble right', guard);
    } else {
      // swap Is left
      const n = parts.slice();
      [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
      if (!just(thm, cur2, join(n), hyp)) {
        console.log('cannot bubble Is left past', kk(parts[is - 1]!));
        break;
      }
      cur2 = fp(join(n));
      console.log('bubble left', guard);
    }
  }

  // From adjacent IsCpo|r_10 Pu try rcpo-3 drop
  {
    const parts = split(cur2);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const pu = parts.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    console.log('pos Is', is, 'pu', pu, 'adj', parts.slice(Math.max(0, is - 1), is + 3).map(kk));
    // drop r_10 Pu
    if (pu >= 0) {
      const n = parts.slice();
      n.splice(pu, 1);
      tryExpr('drop r_10 Pu alone', cur2, join(n));
    }
    // drop both Pus
    {
      const n = parts.filter((x) => kk(x) !== kk('r_10 \\Pu') && kk(x) !== kk('r_20 \\Pu'));
      tryExpr('drop both Pus', cur2, join(n));
    }
    // IsCpo | r_10 Pu | ... → IsCpo | ... (rcpo-3?)
    if (is >= 0 && pu === is + 1) {
      const n = parts.slice();
      n.splice(pu, 1);
      tryExpr('rcpo3-ish drop adj Pu', cur2, join(n));
    }
    // Also try: r_10 Pu | Rcpo → drop via thm-Rcpo-null (need park)
    // And function-cpo-37
  }

  // Direct: park IsCpo(i_1) | r_10 Pu contiguous before Cpo and drop
  {
    // Construct: move Pus next to IsCpo early
    const parts = split(cur);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    const n = parts.filter((x) => kk(x) !== kk('r_10 \\Pu') && kk(x) !== kk('r_20 \\Pu'));
    const is2 = n.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    n.splice(is2 + 1, 0, 'r_10 \\Pu');
    tryExpr('relocate r_10 Pu after IsCpo', cur, join(n));
    // then drop
    const n2 = n.filter((x) => kk(x) !== kk('r_10 \\Pu'));
    // also need drop r_20 - for now
  }
}

console.log('\n=== FAIL 111: move i_2 nPc left + IsCpo left ===');
{
  const cur = steps[111]!;
  const R = steps[112]!;
  console.log('L', split(cur).map(kk).join(' | '));
  console.log('R', split(R).map(kk).join(' | '));
  const A = split(cur);
  // What's the multiset diff?
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  for (const x of A) ca.set(kk(x), (ca.get(kk(x)) || 0) + 1);
  for (const x of split(R)) cb.set(kk(x), (cb.get(kk(x)) || 0) + 1);
  for (const [k, n] of ca) if (cb.get(k) !== n) console.log('diff L', k, n, cb.get(k));
  for (const [k, n] of cb) if (ca.get(k) !== n) console.log('diff R', k, n, ca.get(k));

  // Try unfold: IsCpo at end-ish → move left via rcpo-8 with Cpo,rOn already present elsewhere
  // L has Cpo(r_10), r_10 On early and IsCpo(i_1) late
  // R has IsCpo earlier next to r_10 nPc, and Cpo/On split around
  // Try: swap IsCpo left one by one
  let cur2 = cur;
  const targetPos = split(R).findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  for (let g = 0; g < 30; g++) {
    const parts = split(cur2);
    const is = parts.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
    if (is <= targetPos) {
      console.log('Is reached target-ish', is, targetPos);
      break;
    }
    // try swap left
    const n = parts.slice();
    [n[is - 1], n[is]] = [n[is]!, n[is - 1]!];
    if (just(thm, cur2, join(n), hyp)) {
      cur2 = fp(join(n));
      console.log('Is left past', kk(parts[is - 1]!), '→', is - 1);
      continue;
    }
    // try rcpo-8 reverse: if Cpo,rOn immediately before something... 
    // Or: Cpo(r_10)|r_10 On|...|IsCpo → gather then hop
    console.log('stuck Is left past', kk(parts[is - 1]!));
    // try swap i_2 nPc left from end
    const npc = parts.findIndex((x) => kk(x) === kk('i_2 \\nPc r_10'));
    console.log('i_2 nPc at', npc);
    break;
  }
}
