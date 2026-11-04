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
  for (let g = 0; g < 25; g++) {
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

// seed through unfold (same as ay through 10)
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
swapItem('i \\nPu', '9a');
swapItem('IsCpo(i;r)', '9b');
go(s.replace('IsCpo(i;r),i \\nPu,', 'i \\nPc r,r \\Pu,i \\nPu,'), '10 unfold');
show('after unfold');
// nPcr|i nPc|r Pu|nPu|Is|Pc|Is(r1)|In|iOn|Rcpo

// CRITICAL: park nPu, then i nPc, then r Pu past Is WITHOUT putting rPu between Is and Pc first
// nPu is adjacent to Is
swapItem('i \\nPu', '11 nPu past Is');
show('after nPu past Is');
// expect nPcr|i nPc|r Pu|Is|nPu|Pc|...

swapItem('r \\Pu', '12a rPu past Is'); // may put rPu between Is and nPu
show('after 12a');

// From nPcr|i nPc|r Pu|nPu|Is — if 11 failed, try rPu past nPu first then both past Is
// Reset approach with probes inline

function trySwap(a: string, b: string, label: string) {
  if (!s.includes(a)) {
    console.log(label, 'no pattern');
    return false;
  }
  return go(s.replace(a, b), label);
}

// If nPu past Is failed, try:
trySwap(
  'i \\nPc r,r \\Pu,i \\nPu,IsCpo(i;r_10),',
  'i \\nPc r,i \\nPu,r \\Pu,IsCpo(i;r_10),',
  'alt rPu past nPu'
);
trySwap(
  'i \\nPc r,i \\nPu,r \\Pu,IsCpo(i;r_10),',
  'i \\nPc r,i \\nPu,IsCpo(i;r_10),r \\Pu,',
  'alt rPu past Is → between Is and Pc BAD'
);

show('cur');
{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('left:', A.slice(0, iIs).map(kk).join(' | '));
  console.log('right head:', A.slice(iIs, iIs + 5).map(kk).join(' | '));
}

// i nPc past Is when right is Is|Pc|Is(r1)|... and left nPcr
swapItem('i \\nPc r', '13 i nPc past ?');
show('after 13');
