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

let cur = fp(
  join(
    (() => {
      const A = split(steps[130]!);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(iIs + 1, 0, 'r_10 \\Pu');
      return n;
    })()
  )
);

function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  ', split(cur).map(kk).join(' | '));
    console.log('  ', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();

// In past nPu
{
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (iIn >= 0 && kk(A[iIn + 1]!) === kk('i \\nPu')) {
    if (!swapAt(iIn, '1 In past nPu')) process.exit(1);
  }
}
show();

// In past Is(i;r) to clear path for nPu
{
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (iIn >= 0 && kk(A[iIn + 1]!).includes('IsCpo(i;r)')) {
    // after step1: nPu|In|Is — In past Is
    if (!swapAt(iIn, '2 In past Is(i;r)')) {
      // try nPu past In first? already nPu|In
    }
  }
}
show();

// From nPu|In|Is: In past Is
{
  const A = split(cur);
  console.log('state tokens0-4', A.slice(0, 5).map(kk).join('|'));
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (iIn + 1 === iIs) {
    swapAt(iIn, '2b In past Is');
  } else if (iIs + 1 === iIn) {
    // Is|In
  }
}
show();

// nPu past Is when contig
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (iN >= 0 && kk(A[iN + 1]!) === kk('IsCpo(i;r)')) {
    swapAt(iN, '3 nPu past Is(i;r)');
  } else if (iN >= 0 && kk(A[iN + 1]!).includes('IsCpo')) {
    swapAt(iN, `3 nPu past ${kk(A[iN + 1]!)}`);
  }
}
show();

// Continue bubbling nPu right to after Cpo
for (let k = 0; k < 25; k++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iIs1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (iN < 0) break;
  // target: after Cpo (and ideally after Is(r1) swap)
  if (iC >= 0 && iN > iC && iIs1 >= 0 && iC < iIs1) {
    console.log('nPu past Cpo and Cpo before Is — ready?');
    break;
  }
  if (iC >= 0 && iN === iC + 1) {
    console.log('nPu immediately after Cpo');
    // try Is↔Cpo if Is before Cpo
    break;
  }
  if (iN + 1 < A.length) {
    if (!swapAt(iN, `nPuR ${kk(A[iN + 1]!)}`)) break;
  } else break;
}
show();

// Is↔Cpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  console.log('Is/Cpo/nPu', iIs, iC, A.findIndex((x) => kk(x) === kk('i \\nPu')));
  if (iIs >= 0 && iC === iIs + 1) {
    go(
      join(
        (() => {
          const n = [...A];
          [n[iIs], n[iC]] = [n[iC], n[iIs]];
          return n;
        })()
      ),
      'Is↔Cpo'
    );
  }
}
show();
