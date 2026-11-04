import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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

const thm = 81;
const hyp = hypFor(thm, 0);
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),r \\On,r_1 \\On,IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// Bubble IsCpo left next to In; park nPu right of IsCpo when blocked
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In\s+\\Ps/.test(x));
  const iIs = A.findIndex((x) => /^IsCpo\(/.test(x));
  if (iIn < 0 || iIs < 0 || iIs === iIn + 1) {
    console.log('IsCpo next to In');
    break;
  }
  // try IsCpo left
  const n = A.slice();
  [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
  if (go(join(n), `IsCpo left past ${kk(A[iIs - 1]!)}`)) continue;
  // park nPu: if nPu between In and IsCpo, move it right past IsCpo
  const iNpu = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
  if (iNpu > iIn && iNpu < iIs) {
    // move nPu right toward/past IsCpo
    const n2 = A.slice();
    [n2[iNpu], n2[iNpu + 1]] = [n2[iNpu + 1]!, n2[iNpu]!];
    if (go(join(n2), `park nPu right past ${kk(A[iNpu + 1]!)}`)) continue;
  }
  // unfold IsCpo and try again
  const p = A[iIs]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/)!;
  const n3 = A.slice();
  n3.splice(iIs, 1, `${p[1]} \\nPc ${p[2]}`, `${p[2]} \\Pu`);
  if (!go(join(n3), 'unfold')) break;
  // bubble nPc+rPu left as a pair toward In
  for (let h = 0; h < 15; h++) {
    const B = split(cur);
    const jIn = B.findIndex((x) => /^\\In\s+\\Ps/.test(x));
    const jNpc = B.findIndex((x) => kk(x) === kk(`${p[1]} \\nPc ${p[2]}`));
    // find the unfolded nPc that should be next to r Pu - the one near r Pu
    const jPu = B.findIndex((x) => kk(x) === kk(`${p[2]} \\Pu`));
    if (jNpc < 0 || jPu < 0) break;
    if (jNpc === jIn + 1 || (jPu === jIn + 1 && Math.abs(jNpc - jPu) === 1)) break;
    // move the leftmost of {nPc,rPu} that is right of In leftward
    const lo = Math.min(jNpc, jPu);
    if (lo <= jIn + 1) break;
    const n4 = B.slice();
    [n4[lo - 1], n4[lo]] = [n4[lo]!, n4[lo - 1]!];
    if (!go(join(n4), `unfolded left past ${kk(B[lo - 1]!)}`)) {
      // try other token
      const hi = Math.max(jNpc, jPu);
      if (hi === lo) break;
      const n5 = B.slice();
      [n5[hi - 1], n5[hi]] = [n5[hi]!, n5[hi - 1]!];
      if (!go(join(n5), `unfolded-hi left`)) break;
    }
  }
  // fold
  for (let h = 0; h < 20; h++) {
    const B = split(cur);
    const a = B.map(kk);
    const i1 = a.indexOf(kk(`${p[1]} \\nPc ${p[2]}`));
    const i2 = a.indexOf(kk(`${p[2]} \\Pu`));
    // prefer the nPc adjacent to r Pu - if two nPcs, pick one next to rPu
    let ni = i1;
    if (i1 >= 0 && i2 >= 0 && Math.abs(i1 - i2) !== 1) {
      const idxs = B.map((x, idx) => (kk(x) === kk(`${p[1]} \\nPc ${p[2]}`) ? idx : -1)).filter(
        (x) => x >= 0
      );
      ni = idxs.find((idx) => Math.abs(idx - i2) === 1) ?? idxs[idxs.length - 1]!;
    }
    if (ni < 0 || i2 < 0) break;
    if (Math.abs(ni - i2) === 1) {
      const lo = Math.min(ni, i2);
      const n6 = B.slice();
      n6.splice(lo, 2, `IsCpo(${p[1]};${p[2]})`);
      go(join(n6), 'fold');
      break;
    }
    if (ni < i2) {
      const n6 = B.slice();
      [n6[ni], n6[ni + 1]] = [n6[ni + 1]!, n6[ni]!];
      if (!go(join(n6), 'fold-bubble')) break;
    } else {
      const n6 = B.slice();
      [n6[ni - 1], n6[ni]] = [n6[ni]!, n6[ni - 1]!];
      if (!go(join(n6), 'fold-bubble2')) break;
    }
  }
}
console.log('final', split(cur).map(kk).join(' | '));
