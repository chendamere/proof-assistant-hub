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

// Rebuild to Is|nPc|Cpo|rOn|Rcpo|r1On state quickly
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
  const apply = (nxt: string) => {
    const j = just(81, cur, nxt, hyp);
    if (!j) throw new Error('fail ' + j + ' ' + nxt);
    cur = fp(nxt);
  };
  {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const n = [...A];
    n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
    apply(join(n));
  }
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    n.splice(iN + 1, 0, 'r_1 \\nPc r');
    apply(join(n));
  }
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    [n[iN + 1], n[iN + 2]] = [n[iN + 2]!, n[iN + 1]!];
    apply(join(n));
  }
  {
    const A = split(cur);
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = [...A];
    n.splice(iN, 2, 'IsCpo(r_1;r)');
    apply(join(n));
  }
  // r1On left past Cpo10, r10On
  for (let k = 0; k < 4; k++) {
    const A = split(cur);
    const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (iOn === iRc + 1) break;
    if (iOn > iRc + 1) {
      const n = [...A];
      [n[iOn - 1], n[iOn]] = [n[iOn], n[iOn - 1]];
      if (!just(81, cur, join(n), hyp)) break;
      apply(join(n));
    }
  }
  return cur;
}

let cur = atSpareNpc();
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) return false;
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

// nPc past Cpo, rOn, Rcpo → Is|Cpo|rOn|Rcpo|nPc|r1On
for (const tok of ['Cpo(r)', 'r \\On', 'Rcpo(r_1;r)']) {
  const A = split(cur);
  const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  if (iN >= 0 && kk(A[iN + 1]!) === kk(tok)) {
    if (!swapAt(iN, `nPc past ${tok}`)) process.exit(1);
  }
}
show();

// rcpo-54
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iRon = A.findIndex((x) => kk(x) === kk('r \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iC === iIs + 1 && iRon === iC + 1 && iRc === iRon + 1) {
    const n = [...A];
    n.splice(iC, 3, A[iRc]!, A[iC]!, A[iRon]!);
    if (!go(join(n), 'rcpo-54')) process.exit(1);
  } else console.log('no 54', iIs, iC, iRon, iRc);
}
show();

// Rcpo past Cpo, rOn, nPc, r1On
for (const tok of ['Cpo(r)', 'r \\On', 'r_1 \\nPc r', 'r_1 \\On']) {
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  if (iRc >= 0 && iRc + 1 < A.length && kk(A[iRc + 1]!) === kk(tok)) {
    if (!swapAt(iRc, `Rcpo past ${tok}`)) {
      console.log('stuck past', tok);
      break;
    }
  }
}
show();

// Move nPc left past rOn,Cpo to after Is; r1On should follow or stay for Cpo|rOn|r1On|Rcpo
{
  for (let k = 0; k < 8; k++) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const iN = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    if (iN === iIs + 1) break;
    if (iN > iIs + 1) {
      if (!swapAt(iN - 1, `nPc left ${kk(A[iN - 1]!)}`)) break;
    } else break;
  }
}
show();

// Check if Cpo|rOn|r1On|Rcpo contig
{
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  console.log(
    'contig fold zone',
    A.slice(iC, iC + 4).map(kk).join('|')
  );
  // try insert r1 nPu before Cpo — from converting spare?
  const n = [...A];
  n.splice(iC, 0, 'r_1 \\nPu');
  console.log('insert r1nPu', just(81, cur, join(n), hyp) ?? 'null');
  // fold with existing i nPu renamed — try fold as-is removing Cpo rOn r1On
  const drop = [...A];
  const iR1 = drop.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRon = drop.findIndex((x) => kk(x) === kk('r \\On'));
  const iC2 = drop.findIndex((x) => kk(x) === kk('Cpo(r)'));
  if (iC2 >= 0 && iRon === iC2 + 1 && iR1 === iRon + 1) {
    drop.splice(iC2, 3);
    console.log('drop 3 fold', just(81, cur, join(drop), hyp) ?? 'null');
  }
}
