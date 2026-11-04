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
const R = steps[133]!;

let cur = steps[132]!;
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

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 1);
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (!swapAt(iRc, '2 Rcpo past Pc')) process.exit(1);
}

// Park nPcr left past iOn
{
  const A = split(cur);
  const iOn = A.findIndex((x) => kk(x) === kk('i \\On'));
  if (kk(A[iOn + 1]!) === kk('r_10 \\nPc r')) {
    if (!swapAt(iOn, '3 nPcr left past iOn')) process.exit(1);
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// Try Is10 past Pc now
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '4 Is10 past Pc')) {
    // park Is(i;r) as well?
    console.log('still blocked — try park Is(i;r) left of nPcr/iOn');
  }
}
console.log('>>', split(cur).map(kk).join(' | '));

// Probe Is10|Pc|Rcpo with progressive left context removal
const base = ',IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),';
const baseR = ',r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),';
console.log('bare', just(81, base, baseR, hyp) ?? 'null');
console.log(
  '+nPcr',
  just(81, ',r_10 \\nPc r' + base.slice(0), ',r_10 \\nPc r' + baseR.slice(0), hyp) ?? 'null'
);
console.log(
  '+nPcr proper',
  just(
    81,
    ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),IsCpo(r_1;r),',
    ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),IsCpo(r_1;r),',
    hyp
  ) ?? 'null'
);
console.log(
  '+iOn nPcr',
  just(
    81,
    ',i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    ',i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),',
    hyp
  ) ?? 'null'
);
console.log(
  '+Is(i;r)',
  just(
    81,
    ',IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    ',IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),',
    hyp
  ) ?? 'null'
);
console.log(
  '+nPu',
  just(
    81,
    ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    ',i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),',
    hyp
  ) ?? 'null'
);
console.log(
  'after nPcr parked (nPcr|iOn|Is10|Pc|Rcpo)',
  just(
    81,
    ',r_10 \\nPc r,i \\On,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    ',r_10 \\nPc r,i \\On,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),',
    hyp
  ) ?? 'null'
);
console.log(
  'nPcr|Is10|Pc|Rcpo no iOn',
  just(
    81,
    ',r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    ',r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),',
    hyp
  ) ?? 'null'
);
