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
const TARGET = steps[133]!;

let cur = steps[132]!;
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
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
function show(tag: string) {
  console.log(tag, split(cur).map(kk).join(' | '));
}
function t(n: string, a: string, b: string) {
  console.log('P', n, just(81, a, b, hyp) ?? 'null');
}

t('rPu|Rcpo(r1)|Os', ',r \\Pu,Rcpo(r_1;r),r_1 \\Os,', ',r \\Pu,r_1 \\Os,');
t('rPu|Rcpo(r1)|Tm', ',r \\Pu,Rcpo(r_1;r),&Tm(r_10),', ',r \\Pu,&Tm(r_10),');
t(
  'Os past Is(r1)',
  ',Rcpo(r_1;r),IsCpo(r_1;r),r_1 \\Os,',
  ',Rcpo(r_1;r),r_1 \\Os,IsCpo(r_1;r),'
);

// Path without unfold: use r10 Pu from rcpo-3, move Is(r1) away, drop Rcpo(r1)
{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(i;r_10)')), '2 Is past Rcpo'))
  process.exit(1);
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  if (!go(join(n), '3 add r10 Pu')) process.exit(1);
}
show('Rcpo|Is|Pu|Pc');

// Is(r1) past Cpo, On — but NOT past Rcpo(r1) — leave Is(r1) before Rcpo(r1), then Os past Is(r1), then drop
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (kk(A[i + 1]!) === kk('Cpo(r_10)')) {
    if (!swapAt(i, '4a Is(r1) past Cpo')) process.exit(1);
  }
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (kk(A[i + 1]!) === kk('r_10 \\On')) {
    if (!swapAt(i, '4b Is(r1) past On')) process.exit(1);
  }
}
show('Is(r1)|Rcpo(r1)|Os');

// Os past Is(r1): Rcpo(r1)|Os|Is(r1) wait current Is(r1)|Rcpo(r1)|Os
// First Is(r1) past Rcpo(r1) would put Rcpo before Is(r1)... we want Pu|Rcpo without Is after
// Move Is(r1) left past On past Cpo past Pc past Pu past Is — park left
{
  for (let g = 0; g < 10; g++) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (i < iRc) break; // already left of Rcpo(r1)
    if (!swapAt(i - 1, `5 Is(r1) left past ${kk(A[i - 1]!)}`)) {
      console.log('Is(r1) left stuck');
      break;
    }
  }
}
show('Is(r1) left of Rcpo(r1)?');

// Bubble r10 Pu to Rcpo(r1)
{
  for (let g = 0; g < 12; g++) {
    const A = split(cur);
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
    if (Math.abs(iPu - iR1) === 1) break;
    if (!swapAt(iPu, `6 Pu past ${kk(A[iPu + 1]!)}`)) break;
  }
}
show('Pu|Rcpo(r1)');
{
  const A = split(cur);
  const iR1 = A.findIndex((x) => kk(x) === kk('Rcpo(r_1;r)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (Math.abs(iPu - iR1) === 1) {
    const n = [...A];
    n.splice(iR1, 1);
    if (!go(join(n), '7 drop Rcpo(r1)')) process.exit(1);
  } else {
    console.log('not adj', split(cur).map(kk).join(' | '));
    process.exit(1);
  }
}
show('SUCCESS drop');
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));
