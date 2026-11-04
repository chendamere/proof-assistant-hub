import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const L = steps[130]!;
const R = steps[131]!;

function go(cur: string, nxt: string, label: string): string | null {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  cur', split(cur).map(kk).join(' | '));
    console.log('  nxt', split(nxt).map(kk).join(' | '));
    return null;
  }
  return nxt;
}

function swapAdj(cur: string, a: string, b: string, label: string): string | null {
  const A = split(cur);
  const ia = A.findIndex((x) => kk(x) === kk(a));
  const ib = A.findIndex((x) => kk(x) === kk(b));
  if (ia < 0 || ib < 0 || Math.abs(ia - ib) !== 1) {
    console.log(label, 'not adjacent', ia, ib);
    return null;
  }
  const n = [...A];
  [n[ia], n[ib]] = [n[ib], n[ia]];
  return go(cur, join(n), label);
}

let cur = L;
console.log('L', split(L).map(kk).join(' | '));
console.log('R', split(R).map(kk).join(' | '));

// 1 Rcpo past Pc
{
  const n = swapAdj(cur, 'Rcpo(i;r_10)', 'r_1 \\Pc r_10', '1 Rcpo past Pc');
  if (!n) process.exit(1);
  cur = n;
}

// 2 add Pu
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  const nxt = go(cur, join(n), '2 add r10 Pu');
  if (!nxt) process.exit(1);
  cur = nxt;
}
console.log('>>', split(cur).map(kk).join(' | '));

// Probe alternatives from Is|Pu|Pc|Rcpo
const probes: [string, string, string][] = [
  ['Pu past Pc', 'r_10 \\Pu', 'r_1 \\Pc r_10'],
  ['Is past Pu (noop useful)', 'IsCpo(i;r_10)', 'r_10 \\Pu'],
  ['Pc past Rcpo', 'r_1 \\Pc r_10', 'Rcpo(i;r_10)'],
];
for (const [lab, a, b] of probes) {
  const A = split(cur);
  const ia = A.findIndex((x) => kk(x) === kk(a));
  const ib = A.findIndex((x) => kk(x) === kk(b));
  if (ia < 0 || ib < 0 || Math.abs(ia - ib) !== 1) {
    console.log('probe', lab, 'skip', ia, ib);
    continue;
  }
  const n = [...A];
  [n[ia], n[ib]] = [n[ib], n[ia]];
  console.log('probe', lab, just(81, cur, join(n), hyp) ?? 'FAIL');
}

// Path: Pu past Pc -> Is|Pc|Pu|Rcpo
{
  const n = swapAdj(cur, 'r_10 \\Pu', 'r_1 \\Pc r_10', '3 Pu past Pc');
  if (!n) process.exit(1);
  cur = n;
}
console.log('>>', split(cur).map(kk).join(' | '));

// From Is|Pc|Pu|Rcpo: Rcpo left past Pu?
{
  const n = swapAdj(cur, 'r_10 \\Pu', 'Rcpo(i;r_10)', '4 Rcpo left past Pu');
  if (!n) {
    // try Is past Pc first
    const n2 = swapAdj(cur, 'IsCpo(i;r_10)', 'r_1 \\Pc r_10', '4b Is past Pc');
    if (!n2) process.exit(1);
    cur = n2;
    console.log('>>', split(cur).map(kk).join(' | '));
    // Pc|Is|Pu|Rcpo -> maybe Pu past Is reverse, or Rcpo...
  } else {
    cur = n;
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// Continue bubbling toward Is|Rcpo|Pu|Pc
for (let iter = 0; iter < 12; iter++) {
  if (fp(cur) === fp(R)) {
    console.log('MATCH at iter', iter);
    break;
  }
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  // desired order indices: Is < Rcpo < Pu < Pc among these four
  const want = [
    [iIs, iRc, 'Is/Rcpo'],
    [iRc, iPu, 'Rcpo/Pu'],
    [iPu, iPc, 'Pu/Pc'],
  ] as const;
  let moved = false;
  for (const [a, b, lab] of want) {
    if (a < 0 || b < 0) continue;
    if (a < b && b === a + 1) continue; // already contig correct
    if (b === a - 1) {
      // adjacent but reversed — swap
      const n = [...A];
      [n[b], n[a]] = [n[a], n[b]];
      const j = just(81, cur, join(n), hyp);
      console.log(`bubble ${lab}`, j ?? 'FAIL');
      if (j) {
        cur = join(n);
        moved = true;
        break;
      }
    }
  }
  if (!moved) {
    // try any adjacent swap among the four that reduces inversion count
    const idxs = [iIs, iRc, iPu, iPc];
    const labels = ['Is', 'Rc', 'Pu', 'Pc'];
    const rank = new Map([
      [iIs, 0],
      [iRc, 1],
      [iPu, 2],
      [iPc, 3],
    ]);
    let best: string | null = null;
    let bestLab = '';
    let bestInv = 999;
    const inv = (arr: number[]) => {
      let c = 0;
      for (let i = 0; i < arr.length; i++)
        for (let j = i + 1; j < arr.length; j++) if (rank.get(arr[i]!)! > rank.get(arr[j]!)!) c++;
      return c;
    };
    const baseInv = inv(idxs.filter((x) => x >= 0).sort((a, b) => a - b));
    for (let i = 0; i < A.length - 1; i++) {
      const left = idxs.indexOf(i);
      const right = idxs.indexOf(i + 1);
      if (left < 0 || right < 0) continue;
      const n = [...A];
      [n[i], n[i + 1]] = [n[i + 1], n[i]];
      const nxt = join(n);
      if (!just(81, cur, nxt, hyp)) continue;
      const nIdx = [
        n.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')),
        n.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)')),
        n.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
        n.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10')),
      ];
      const ni = inv(nIdx.filter((x) => x >= 0).sort((a, b) => a - b));
      if (ni < bestInv) {
        bestInv = ni;
        best = nxt;
        bestLab = `swap ${labels[left]}/${labels[right]} inv ${baseInv}->${ni}`;
      }
    }
    if (best) {
      console.log(bestLab, 'ok');
      cur = best;
      moved = true;
    }
  }
  if (!moved) {
    console.log('stuck', split(cur).map(kk).join(' | '));
    break;
  }
  console.log('>>', split(cur).map(kk).join(' | '));
}
console.log('MATCH', fp(cur) === fp(R));
