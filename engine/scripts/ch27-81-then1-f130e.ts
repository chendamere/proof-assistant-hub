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
const L = steps[130]!;
const R = steps[131]!;

function go(cur: string, nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  cur', split(cur).map(kk).join(' | '));
    console.log('  nxt', split(nxt).map(kk).join(' | '));
  }
  return !!j;
}

console.log('L', split(L).map(kk).join(' | '));
console.log('R', split(R).map(kk).join(' | '));

let cur = L;

// 1) Rcpo past Pc
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iRc < 0 || iPc < 0 || iRc !== iPc - 1) {
    console.log('not contig Rcpo|Pc', iRc, iPc);
    process.exit(1);
  }
  const n = [...A];
  [n[iRc], n[iPc]] = [n[iPc], n[iRc]];
  const nxt = join(n);
  if (!go(cur, nxt, '1 Rcpo past Pc')) process.exit(1);
  cur = nxt;
}

// 2) add r10 Pu after IsCpo(i;r10)
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  const n = [...A];
  n.splice(iIs + 1, 0, 'r_10 \\Pu');
  const nxt = join(n);
  if (!go(cur, nxt, '2 rev rcpo-3 add r10 Pu')) process.exit(1);
  cur = nxt;
}

// 3) Rcpo left past Pc: Is|Pu|Pc|Rcpo -> Is|Pu|Rcpo|Pc
{
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('after add', split(cur).map(kk).join(' | '));
  if (iPc < 0 || iRc < 0 || iRc !== iPc + 1) {
    console.log('not Pc|Rcpo', iPc, iRc);
    process.exit(1);
  }
  const n = [...A];
  [n[iPc], n[iRc]] = [n[iRc], n[iPc]];
  const nxt = join(n);
  if (!go(cur, nxt, '3 Rcpo left past Pc')) process.exit(1);
  cur = nxt;
}

// 4) Rcpo left past Pu: Is|Pu|Rcpo|Pc -> Is|Rcpo|Pu|Pc
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  console.log('before Pu/Rcpo', split(cur).map(kk).join(' | '));
  if (iPu < 0 || iRc < 0 || iRc !== iPu + 1) {
    console.log('not Pu|Rcpo', iPu, iRc);
    process.exit(1);
  }
  const n = [...A];
  [n[iPu], n[iRc]] = [n[iRc], n[iPu]];
  const nxt = join(n);
  if (!go(cur, nxt, '4 Rcpo left past Pu')) process.exit(1);
  cur = nxt;
}

console.log('final', split(cur).map(kk).join(' | '));
console.log('MATCH', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  console.log('cur', split(cur).map(kk).join(' | '));
  console.log('R  ', split(R).map(kk).join(' | '));
  console.log('direct just', just(81, cur, R, hyp) ?? 'null');
}
