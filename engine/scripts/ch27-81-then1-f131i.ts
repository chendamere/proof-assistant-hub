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

const goal132 = steps[132]!;
const alt132 = join(
  (() => {
    const A = split(goal132);
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const n = [...A];
    if (iRc < iPu) [n[iRc], n[iPu]] = [n[iPu], n[iRc]];
    return n;
  })()
);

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
console.log('130→alt131', just(81, steps[130]!, cur, hyp));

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
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1], n[i]];
  return go(join(n), label);
}
function show() {
  console.log('>>', split(cur).map(kk).join(' | '));
}

show();

// Bubble i nPu right until after Is(r1), then past Cpo
for (let k = 0; k < 20; k++) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iN < 0 || iC < 0) break;
  if (iN === iC + 1) {
    console.log('nPu just after Cpo');
    break;
  }
  if (iN < iC) {
    if (!swapAt(iN, `nPuR ${kk(A[iN + 1]!)}`)) break;
  } else break;
}
show();

// Is↔Cpo: find Is(r1) immediately before Cpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  console.log('Is/Cpo', iIs, iC);
  if (iC === iIs + 1) {
    if (!swapAt(iIs, 'Is↔Cpo')) process.exit(1);
  } else if (iIs === iC + 1) {
    console.log('already Cpo|Is');
  } else {
    console.log('not adjacent');
  }
}
show();

// Try create i Ps r1 and transfer
console.log('\n--- try Ps ---');
{
  const A = split(cur);
  // insert i Ps r1 after In
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const n = [...A];
  n.splice(iIn + 1, 0, 'i \\Ps r_1');
  console.log('add i Ps r1', just(81, cur, join(n), hyp) ?? 'null');
}

// Transfer probe with synthetic Ps
console.log(
  'transfer with Ps',
  just(
    81,
    ',i \\Ps r_1,i \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    ',i \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'fold after transfer',
  just(
    81,
    ',i \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    ',i \\Ps r_1,r_1 \\nPu,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
