import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const tgt = all[133]!;
let s = all[132]!;
const path: string[] = [s];

function split(expr: string): string[] {
  const str = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') depth--;
    else if (str[i] === ',' && depth === 0) {
      const p = str.slice(start, i).trim();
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

function go(nxt: string, label: string): boolean {
  const nf = fp(nxt);
  if (nf === s) {
    console.log(label, 'NOOP');
    return false;
  }
  const j = just(81, s, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (j) {
    s = nf;
    path.push(s);
    return true;
  }
  return false;
}

function swapAdjacent(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) {
    console.log(label, 'missing', item);
    return false;
  }
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label} (${A[i]} ↔ ${A[i + 1]})`);
}

function bubblePast(item: string, untilBefore: string, label: string): boolean {
  for (let guard = 0; guard < 20; guard++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(untilBefore));
    if (i < 0 || j < 0) {
      console.log(label, 'missing', item, untilBefore);
      return false;
    }
    if (i === j - 1) {
      console.log(label, 'done adjacent before', untilBefore);
      return true;
    }
    if (i > j) {
      console.log(label, 'already past', untilBefore);
      return true;
    }
    if (!swapAdjacent(item, `${label}#${guard}`)) return false;
  }
  return false;
}

console.log('start', split(s).map(kk).join(' | '));

go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 drop Pu'
);
go(
  join(
    (() => {
      const A = split(s);
      const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
      const n = [...A];
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      return n;
    })()
  ),
  '2 Rcpo past Pc'
);
go(
  join(
    (() => {
      const A = split(s);
      const i = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
      const n = [...A];
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      return n;
    })()
  ),
  '3 Is(r1) past Rcpo'
);
console.log('seeded', split(s).map(kk).join(' | '));
// In|nPu|Is(i;r)|iOn|nPcr|Is|Pc|Is(r1)|Rcpo|Cpo|On|Rcpo(r1)|Os|Tm

// Park nPcr past Is|Pc|Is(r1) so left can meet Is, OR park left past nPcr first
// First: In past nPu
go(
  s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'),
  '4 In past nPu'
);

// Bubble In until before Rcpo (past Is(i;r), iOn, nPcr, Is, Pc, Is(r1))
bubblePast('\\In \\Ps i', 'Rcpo(i;r_10)', '5 In→Rcpo');
console.log('after In', split(s).map(kk).join(' | '));

// Bubble nPu until before Rcpo (or before In if In is before Rcpo)
bubblePast('i \\nPu', 'Rcpo(i;r_10)', '6 nPu→Rcpo');
console.log('after nPu', split(s).map(kk).join(' | '));

// Bubble Is(i;r)
bubblePast('IsCpo(i;r)', 'Rcpo(i;r_10)', '7 Is(i;r)→Rcpo');
console.log('after Is(i;r)', split(s).map(kk).join(' | '));

// Bubble iOn
bubblePast('i \\On', 'Rcpo(i;r_10)', '8 iOn→Rcpo');
console.log('after iOn', split(s).map(kk).join(' | '));

// Now try Is past Pc — hope left is clear (only nPcr?)
console.log('cur', split(s).map(kk).join(' | '));
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '9 Is past Pc');
  } else console.log('9 Is not next to Pc', A[i], A[i + 1]);
}
console.log('after 9', split(s).map(kk).join(' | '));
console.log('tgt   ', split(tgt).map(kk).join(' | '));
console.log('match?', fp(s) === fp(tgt), 'path', path.length);
