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
const hyp = hypFor(81, 1);

function t(name: string, L: string, R: string) {
  console.log(name, just(81, L, R, hyp) ?? 'null');
}

t(
  'IsCpo(r1)↔IsCpo(i)',
  ',IsCpo(r_1;r),IsCpo(i;r),',
  ',IsCpo(i;r),IsCpo(r_1;r),'
);
t(
  'IsCpo(i)↔Cpo',
  ',IsCpo(i;r),Cpo(r),',
  ',Cpo(r),IsCpo(i;r),'
);
t(
  'IsCpo(i) past rOn',
  ',IsCpo(i;r),r \\On,',
  ',r \\On,IsCpo(i;r),'
);
t(
  'IsCpo(i) past iOn',
  ',IsCpo(i;r),i \\On,',
  ',i \\On,IsCpo(i;r),'
);
t(
  'IsCpo(i) past In Pn',
  ',IsCpo(i;r),\\In \\Pn i,',
  ',\\In \\Pn i,IsCpo(i;r),'
);
t(
  'IsCpo(r1) past In Pn',
  ',IsCpo(r_1;r),\\In \\Pn i,',
  ',\\In \\Pn i,IsCpo(r_1;r),'
);
t(
  'IsCpo(r1) past Pc when IsCpo(i;r10) after',
  ',\\In \\Pn i,IsCpo(r_1;r),r_1 \\Pc r_10,IsCpo(i;r_10),',
  ',\\In \\Pn i,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),'
);
t(
  'IsCpo(r1)|Pc with IsCpo after — end',
  ',IsCpo(r_1;r),r_1 \\Pc r_10,',
  ',r_1 \\Pc r_10,IsCpo(r_1;r),'
);

// rcpo25 with i: i nPu, Cpo, r On, i On, Rcpo(i;r)
t(
  'rcpo25 i fold',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,Rcpo(i;r),'
);

// From stuck: park IsCpo(i;r) via unfold
t(
  'unfold IsCpo(i;r)',
  ',IsCpo(i;r),Cpo(r),',
  ',i \\nPc r,r \\Pu,Cpo(r),'
);

// Can r Pu past Cpo? no. Can we move Cpo left past IsCpo blockers using rcpo25?

// Strategy: get i nPu | Cpo | rOn | iOn | Rcpo(i) by moving middle stuff out
let cur =
  ',i \\nPu,r_10 \\nPc r,IsCpo(r_1;r),IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}

show('start');
// Move Rcpo(i;r) left toward iOn
for (let g = 0; g < 15; g++) {
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('i \\On'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r)'));
  if (iRc === iR1 + 1) break;
  if (iRc > iR1 + 1 && swapAt(iRc - 1, `Rcpo(i)L ${kk(A[iRc - 1]!)}`)) continue;
  break;
}
show('Rcpo(i) moved');

// Move Cpo right next to rOn (already is), clear between nPu and Cpo
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const a = A.map(kk);
  const iN = a.indexOf(kk('i \\nPu'));
  const iC = a.indexOf(kk('Cpo(r)'));
  const iRo = a.indexOf(kk('r \\On'));
  const iIo = a.indexOf(kk('i \\On'));
  const iRc = a.indexOf(kk('Rcpo(i;r)'));
  console.log(`  nPu=${iN} Cpo=${iC} rOn=${iRo} iOn=${iIo} Rcpo(i)=${iRc}`);
  if (iC === iN + 1 && iRo === iC + 1 && iIo === iRo + 1 && iRc === iIo + 1) {
    console.log('CONTIG');
    break;
  }
  // move blockers between nPu and Cpo left of nPu or right of Cpo
  if (iC > iN + 1) {
    const blk = iN + 1;
    // try move blocker right past Cpo direction: swap blocker right
    if (swapAt(blk, `blkR ${kk(A[blk]!)}`)) continue;
    if (swapAt(iN, `blkL ${kk(A[blk]!)}`)) continue;
  }
  if (iRc > iIo + 1 && swapAt(iRc - 1, 'RcL')) continue;
  if (iIo > iRo + 1 && swapAt(iIo - 1, 'iOnL')) continue;
  if (iRo > iC + 1 && swapAt(iRo - 1, 'rOnL')) continue;
  show('stuck arrange');
  break;
}
show('end arrange');
