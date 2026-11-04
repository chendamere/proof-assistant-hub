import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab.ts';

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
const hyp = hypFor(81, 0);

// Why fold failed
console.log(
  'fold rPu|nPc',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,r \\Pu,r_1 \\nPc r,r_1 \\nPc r,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'fold nPc|rPu',
  just(
    81,
    ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,r_1 \\nPc r,r \\Pu,r_1 \\nPc r,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,IsCpo(r_1;r),r_1 \\nPc r,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  'swap to nPc|rPu',
  just(
    81,
    ',r_10 \\On,r \\Pu,r_1 \\nPc r,r_1 \\nPc r,Rcpo(r_1;r),',
    ',r_10 \\On,r_1 \\nPc r,r \\Pu,r_1 \\nPc r,Rcpo(r_1;r),',
    hyp
  ) ?? 'null'
);

// Rcpo past various
const toks = ['r_1 \\Pc r_10', 'r_10 \\Pu', 'Cpo(r_10)', 'r_10 \\On', 'r \\Pu', 'r_1 \\nPc r'];
for (const t of toks) {
  console.log(
    `RcpoL past ${t.replace(/\s/g, '')}`,
    just(81, `,${t},Rcpo(r_1;r),`, `,Rcpo(r_1;r),${t},`, hyp) ?? 'null'
  );
}

// From near-contiguous, move blockers right past Rcpo
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,r \\Pu,r_1 \\nPc r,r_1 \\nPc r,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(tag: string) {
  console.log('>>', tag, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

show('start');
// First order nPc|rPu and fold one IsCpo, undup other nPc maybe
swapAt(9, 'rPu↔nPc'); // rPu|nPc -> nPc|rPu
show('ordered');
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const ni = idxs.find((i) => Math.abs(i - iPu) === 1)!;
  const lo = Math.min(ni, iPu);
  const n = A.slice();
  n.splice(lo, 2, 'IsCpo(r_1;r)');
  go(join(n), 'fold');
}
show('folded');
// undup remaining nPc if duplicate? only one left next to IsCpo or Rcpo
{
  const A = split(cur);
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  console.log('nPcs', idxs);
}

// Move Pc and r10 block and IsCpo/nPc right past Rcpo, OR Rcpo left through Pc/r10
console.log('\n=== clear between r1On and Rcpo ===');
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const iRc = A.findIndex((x) => /^Rcpo/.test(x));
  if (iRc === iR1 + 1) {
    console.log('Rcpo adjacent to r1On!');
    break;
  }
  // move token immediately left of Rcpo right past Rcpo
  if (!swapAt(iRc - 1, `preRc ${kk(A[iRc - 1]!)}`)) {
    // try Rcpo left
    if (!swapAt(iRc - 1, 'RcpoL retry')) {
      show('stuck clear');
      break;
    }
  }
}
show('cleared');

// Check contiguous nPu Cpo rOn r1On Rcpo
{
  const A = split(cur);
  const a = A.map(kk);
  console.log(
    'contig?',
    a.indexOf(kk('r_1 \\nPu')),
    a.indexOf(kk('Cpo(r)')),
    a.indexOf(kk('r \\On')),
    a.indexOf(kk('r_1 \\On')),
    A.findIndex((x) => /^Rcpo/.test(x))
  );
  show('state');
  const iN = a.indexOf(kk('r_1 \\nPu'));
  if (
    a.indexOf(kk('Cpo(r)')) === iN + 1 &&
    a.indexOf(kk('r \\On')) === iN + 2 &&
    a.indexOf(kk('r_1 \\On')) === iN + 3 &&
    A.findIndex((x) => /^Rcpo/.test(x)) === iN + 4
  ) {
    const n = A.slice();
    n.splice(iN + 1, 4, 'Rcpo(r_1;r)');
    go(join(n), 'rcpo25 fold');
    show('FOLDED rcpo25');
  }
}
