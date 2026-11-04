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
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

// KEEP Pu. Get Is(i;r)|nPcr|Is|Pu by parking In, iOn, nPu appropriately.
show('start');

// Park In past nPu then past Is(i;r), iOn, nPcr, Is — to between Is and Pu
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '1 In past nPu');
{
  for (let g = 0; g < 10; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
    const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (i < 0 || j < 0 || i === j + 1 || i > j + 1) break;
    // swap In with next until just after Is
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `2 In#${g}`)) break;
  }
}
show('after In');

// Park iOn past nPcr, Is
{
  for (let g = 0; g < 10; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk('i \\On'));
    const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (i < 0 || j < 0 || i > j) {
      console.log('iOn parked or past Is');
      break;
    }
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `3 iOn#${g}`)) break;
  }
}
show('after iOn');

// Want Is(i;r)|nPcr|Is|Pu. Currently maybe nPu|Is(i;r)|nPcr|Is|In|iOn|Pu|Rcpo|Pc|...
// Move nPu past Is(i;r): Is(i;r)|nPu|nPcr|Is
go(s.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,'), '4 nPu past Is(i;r)');
// nPu past nPcr: Is(i;r)|nPcr|nPu|Is — OR leapfrog Is(i;r) first

t(
  'leapfrog with nPu between Is(i;r) and nPcr',
  ',IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'leapfrog with nPu after nPcr',
  ',IsCpo(i;r),r_10 \\nPc r,i \\nPu,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
  ',r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),i \\nPu,r_10 \\Pu,Rcpo(i;r_10),'
);
t(
  'leapfrog exact after step 4 shape',
  s.includes('IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,')
    ? s
    : ',IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,',
  s.includes('IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,')
    ? s.replace(
        'IsCpo(i;r),i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,',
        'i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,'
      )
    : ',i \\nPu,r_10 \\nPc r,IsCpo(i;r_10),IsCpo(i;r),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,'
);

show('cur');
// Try leapfrog now
{
  const A = split(s);
  const i0 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iN = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('positions Is(i;r), nPcr, Is', i0, iN, iIs);
  if (i0 >= 0 && iN === i0 + 1 && iIs === i0 + 2) {
    // Is(i;r)|nPcr|Is → nPcr|Is|Is(i;r)
    const n = [...A];
    n.splice(i0, 3, A[iN]!, A[iIs]!, A[i0]!);
    go(join(n), '5 leapfrog Is(i;r)');
  } else if (i0 >= 0 && kk(A[i0 + 1]!) === kk('i \\nPu') && iN === i0 + 2 && iIs === i0 + 3) {
    // Is(i;r)|nPu|nPcr|Is — try leapfrog over nPu|nPcr|Is
    const n = [...A];
    n.splice(i0, 4, A[i0 + 1]!, A[iN]!, A[iIs]!, A[i0]!);
    go(join(n), '5b leapfrog over nPu|nPcr|Is');
  }
}
show('after leapfrog');
console.log('tgt', split(tgt).map(kk).join(' | '));
