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
function show(tag: string) {
  console.log(tag, split(s).map(kk).join(' | '));
}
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
function swapItem(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) {
    console.log(label, 'missing', item);
    return false;
  }
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}
function bubbleBefore(item: string, before: string, label: string) {
  for (let g = 0; g < 20; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(before));
    if (i < 0 || j < 0 || i >= j - 1) {
      console.log(label, 'OK');
      return true;
    }
    if (!swapItem(item, `${label}#${g}`)) return false;
  }
  return false;
}

go(
  s.replace('IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),'),
  '1 drop Pu'
);
swapItem('Rcpo(i;r_10)', '2');
swapItem('Rcpo(i;r_10)', '3');
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '4');
bubbleBefore('\\In \\Ps i', 'Rcpo(i;r_10)', '5 In');
swapItem('i \\nPu', '6a');
swapItem('i \\nPu', '6b');
swapItem('i \\nPu', '6c');
swapItem('i \\On', '6d');
swapItem('IsCpo(i;r)', '6e');
bubbleBefore('i \\On', 'Rcpo(i;r_10)', '7 iOn');
swapItem('r_10 \\nPc r', '8a');
swapItem('r_10 \\nPc r', '8b');
show('after 8: Is(i;r)|nPu|nPcr|Is');

// nPu past nPcr, Is(i;r) past nPcr
swapItem('i \\nPu', '9a nPu past nPcr'); // Is(i;r)|nPcr|nPu|Is
swapItem('IsCpo(i;r)', '9b Is(i;r) past nPcr'); // nPcr|Is(i;r)|nPu|Is
show('after 9');

// UNFOLD Is(i;r) to clear sibling Is blocker
go(
  s.replace('IsCpo(i;r),i \\nPu,', 'i \\nPc r,r \\Pu,i \\nPu,'),
  '10 unfold Is(i;r)'
);
show('after unfold');

// Park i nPc and r Pu past Is|Pc|Is(r1)|In|iOn to before Rcpo (or past Is at least)
bubbleBefore('r \\Pu', 'Rcpo(i;r_10)', '11 rPu');
show('after rPu');
bubbleBefore('i \\nPc r', 'Rcpo(i;r_10)', '12 i nPc');
show('after i nPc');

// nPu past Is now?
bubbleBefore('i \\nPu', 'Rcpo(i;r_10)', '13 nPu');
show('after nPu');

// nPcr: Is past nPcr if adjacent
{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('left of Is:', A.slice(0, iIs).map(kk).join(' | '));
  if (iIs > 0 && kk(A[iIs - 1]!) === kk('r_10 \\nPc r')) {
    const n = [...A];
    [n[iIs - 1], n[iIs]] = [n[iIs]!, n[iIs - 1]!];
    go(join(n), '14 Is past nPcr');
  }
}
show('after 14');

{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_10 \\nPc r')) {
    swapItem('r_10 \\nPc r', '15 nPcr past next');
  }
}
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), '16 Is past Pc');
  } else console.log('16 around', A.slice(i, i + 4).map(kk));
}
show('after 16');

// Fold i nPc|r Pu back to Is(i;r) when contiguous
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('i \\nPc r'));
  if (i >= 0 && kk(A[i + 1]!) === kk('r \\Pu')) {
    const n = [...A];
    n.splice(i, 2, 'IsCpo(i;r)');
    go(join(n), '17 fold Is(i;r)');
  } else {
    console.log('17 need contig i nPc|r Pu', A.map(kk).join(' | '));
    // bubble them together
  }
}

const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 200; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  const pos = new Map<string, number[]>();
  goalItems.forEach((g, gi) => {
    if (!pos.has(g)) pos.set(g, []);
    pos.get(g)!.push(gi);
  });
  const used = new Map<string, number>();
  let moved = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (!just(81, s, nxt, hyp)) continue;
    s = fp(nxt);
    path.push(s);
    console.log('g', k0, '↔', k1);
    moved = true;
    break;
  }
  if (!moved) {
    // try fold if possible
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk('i \\nPc r'));
    if (i >= 0 && i + 1 < A.length && kk(A[i + 1]!) === kk('r \\Pu')) {
      const n = [...A];
      n.splice(i, 2, 'IsCpo(i;r)');
      const nxt = join(n);
      if (just(81, s, nxt, hyp)) {
        s = fp(nxt);
        path.push(s);
        console.log('fold');
        continue;
      }
    }
    console.log('stuck', split(s).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH?', fp(s) === fp(tgt), path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
