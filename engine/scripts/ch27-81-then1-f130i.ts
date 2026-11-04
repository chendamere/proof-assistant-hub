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

let cur = L;
const path: { label: string; expr: string }[] = [{ label: 'start', expr: cur }];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(nxt);
  path.push({ label, expr: cur });
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();
// 1 Rcpo past Pc
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '1 Rcpo past Pc')) process.exit(1);
}
show();
// 2 add Pu
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '2 add Pu')) process.exit(1);
}
show();
// 3 Pu past Pc
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (!swapAt(iPu, '3 Pu past Pc')) process.exit(1);
}
show();
// Now Is|Pc|Pu|Rcpo — try Is past Pc
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log(
    'probe Is↔Pc',
    just(
      81,
      cur,
      join(
        (() => {
          const n = [...A];
          [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
          return n;
        })()
      ),
      hyp
    ) ?? 'FAIL'
  );
  if (swapAt(iIs, '4 Is past Pc → Pc|Is|Pu|Rcpo')) {
    show();
    // 5 Pu past Rcpo?
    const B = split(cur);
    const iPu = B.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (swapAt(iPu, '5 Pu past Rcpo')) {
      show();
      // 6 bring Pc between Rcpo and ... need Is|Rcpo|Pu|Pc
      // Currently likely: Pc|Is|Rcpo|Pu|...
      // Want: Is|Rcpo|Pu|Pc
    }
  }
}

// Also try from Is|Pc|Pu|Rcpo: nPcr past Is? or park Pc left past Is via other route
console.log('\n--- from Is|Pc|Pu|Rcpo alt ---');
// reset to after step 3
cur = path.find((p) => p.label === '3 Pu past Pc')!.expr;
show();
{
  // Move Pc left past nPcr etc: first need Is past Pc
  const probes: string[][] = [];
  const A = split(cur);
  for (let i = 0; i < A.length - 1; i++) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1], n[i]];
    const j = just(81, cur, join(n), hyp);
    if (j) console.log('legal', kk(A[i]!), '↔', kk(A[i + 1]!), j);
  }
}
