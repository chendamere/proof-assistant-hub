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

{
  const A = split(cur);
  const n = [...A];
  n.splice(
    A.findIndex((x) => kk(x) === kk('r_10 \\Pu')),
    1
  );
  if (!go(join(n), '1 drop Pu')) process.exit(1);
}
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('Rcpo(i;r_10)')), '2 Rcpo past Pc'))
  process.exit(1);
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('Rcpo(i;r_10)')), '3 Is(r1) past Rcpo'))
  process.exit(1);
show('seeded Is|Pc|Is(r1)|Rcpo');

// Undo Is(r1) past Rcpo to get Is|Pc|Rcpo|Is(r1)
if (!swapAt(split(cur).findIndex((x) => kk(x) === kk('IsCpo(r_1;r)')), '4 Is(r1) past Rcpo undo'))
  process.exit(1);
show('Is|Pc|Rcpo|Is(r1)');

// Is(r1) past Rcpo left? already Rcpo|Is(r1). Want Is(r1) past Rcpo leftward = Rcpo|Is(r1)→Is(r1)|Rcpo which is step 3.

// From Is|Pc|Rcpo|Is(r1)|Cpo: move Is(r1) past Cpo etc far right, then Is past Pc with Rcpo|Is|Pc only — need empty right
// We know Rcpo|Is|Pc alone works. Park everything after Pc to the left of Rcpo|Is|Pc.

// Move Is(r1) past Cpo, On, Rcpo(r1), Os — then Cpo left past Pc, etc. (same as before)
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const next = kk(A[i + 1]!);
  if (next === kk('r_1 \\Os') || next === kk('&Tm(r_10)')) break;
  if (!swapAt(i, `5 Is(r1) past ${next}`)) break;
}
show('Is(r1) parked');

// Now Is|Pc|Rcpo|Cpo|On|Rcpo(r1)|Is(r1)|Os — wait Rcpo still before Cpo
// Actually after undo: Is|Pc|Rcpo|Is(r1)|Cpo then Is(r1) past Cpo: Is|Pc|Rcpo|Cpo|Is(r1)|On|...
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));

// Try Is past Pc with nPcr|Is|Pc|Rcpo and Is(r1) not after Pc — Is(r1) is after Rcpo now
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(iIs, iIs + 5).map(kk).join(' | '));
  // expect Is|Pc|Rcpo|Cpo or Is|Pc|Rcpo|Is(r1)
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10') && kk(A[iIs + 2]!) === kk('Rcpo(i;r_10)')) {
    if (!swapAt(iIs, '6 Is past Pc with Rcpo after Pc')) {
      console.log('still blocked — likely nPcr/iOn/Is(i;r) left or Cpo after Rcpo');
    }
  }
}
show('after try');
console.log('match?', fp(cur) === fp(TARGET));
