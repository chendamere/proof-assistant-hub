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

function atSpareNpc(): string {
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
  const apply = (nxt: string, lab: string) => {
    const j = just(81, cur, nxt, hyp);
    if (!j) throw new Error(lab + ' ' + (j ?? 'null'));
    cur = fp(nxt);
  };
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const n = [...A];
    n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
    apply(join(n), 'unfold');
  }
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    n.splice(iN + 1, 0, 'r_1 \\nPc r');
    apply(join(n), 'dup');
  }
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    [n[iN + 1], n[iN + 2]] = [n[iN + 2]!, n[iN + 1]!];
    apply(join(n), 'swap');
  }
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    n.splice(iN, 2, 'IsCpo(r_1;r)');
    apply(join(n), 'fold');
  }
  for (let k = 0; k < 4; k++) {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iOn === iRc + 1) break;
    if (iOn > iRc + 1) {
      const n = [...A];
      [n[iOn - 1], n[iOn]] = [n[iOn], n[iOn - 1]];
      if (!just(81, cur, join(n), hyp)) break;
      apply(join(n), 'r1On left');
    }
  }
  return cur;
}

let cur = atSpareNpc();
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
console.log(
  'Rcpo past nPc?',
  just(81, ',r_1 \\nPc r,Rcpo(r_1;r),', ',Rcpo(r_1;r),r_1 \\nPc r,', hyp) ?? 'null'
);

// 1 Cpo left past nPc
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (kk(A[iN + 1]!) === kk('Cpo(r)')) {
    if (!swapAt(iN, '1 Cpo left past nPc')) process.exit(1);
  }
}
show();
// 2 Cpo left past Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (kk(A[iIs + 1]!) === kk('Cpo(r)')) {
    if (!swapAt(iIs, '2 Cpo left past Is')) process.exit(1);
  }
}
show();
// 3 rOn left past nPc
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (iN >= 0 && kk(A[iN + 1]!) === kk('r \\On')) {
    if (!swapAt(iN, '3 rOn left past nPc')) process.exit(1);
  }
}
show();
// 4 rOn left past Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (iIs >= 0 && kk(A[iIs + 1]!) === kk('r \\On')) {
    if (!swapAt(iIs, '4 rOn left past Is')) process.exit(1);
  }
}
show();
// 5 rcpo-34
{
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  console.log('34', iN, iOn, iRc, 'want On between nPc and Rcpo', iOn === iN + 1 && iRc === iOn + 1);
  // currently nPc|Rcpo|r1On — need to move On left first via 34 which is exactly that if Is before nPc
  if (iRc === iN + 1 && iOn === iRc + 1) {
    const n = [...A];
    [n[iRc], n[iOn]] = [n[iOn], n[iRc]];
    if (!go(join(n), '5 rcpo-34 On past Rcpo (left)')) process.exit(1);
  }
}
show();

// 6 get Cpo|rOn|r1On|Rcpo: move r1On left past nPc and Is
{
  for (let k = 0; k < 6; k++) {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRon = A.findIndex((x) => kk(x) === kk('r \\On'));
    if (iOn === iRon + 1) {
      console.log('rOn|r1On contig');
      break;
    }
    if (iOn > iRon + 1) {
      if (!swapAt(iOn - 1, `6 r1On left ${kk(A[iOn - 1]!)}`)) break;
    } else break;
  }
}
show();

// 7 move Is|nPc out (right past Rcpo via Is past Rcpo after parking nPc)
{
  const A = split(cur);
  console.log('zone', A.map(kk).join(' | '));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  console.log('fold slice', A.slice(iC, iC + 5).map(kk).join('|'));
}
