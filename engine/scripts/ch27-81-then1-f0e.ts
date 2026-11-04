import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
const thm = 81;
const hyp = hypFor(thm, 1);
const steps = stepsFor(thm, 'then', 1).map(fp);
let cur = steps[49]!;
const R = steps[50]!;
const path: string[] = [];

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  if (!h) {
    console.log(label, 'FAIL');
    return false;
  }
  console.log(label, h);
  cur = fp(next);
  path.push(cur);
  return true;
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

show('L');

// Move Pc past r10nPc first so IsCpo(r1)|r10nPc|Pc|IsCpo(i)...
swapAt(2, 'Pc/r10nPc');
show('a');

// Why IsCpo(i)↔Cpo fails — test after removing IsCpo(r1) from left by parking it right of Pc only
// Current: nPu|IsCpo(r1)|r10nPc|Pc|IsCpo(i)|Cpo|...
// Swap IsCpo(r1) with r10nPc?
console.log(
  'Is(r1)/r10nPc',
  just(
    thm,
    cur,
    (() => {
      const A = split(cur);
      const n = A.slice();
      [n[1], n[2]] = [n[2]!, n[1]!];
      return join(n);
    })(),
    hyp
  ) ?? 'null'
);

// Move IsCpo(i) left past Pc and r10nPc toward IsCpo(r1)
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iR1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (i === iR1 + 1) break;
  if (i > iR1 + 1 && swapAt(i - 1, `Is(i)L ${kk(A[i - 1]!)}`)) continue;
  break;
}
show('Is(i) near Is(r1)');

// Swap the two IsCpos
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iR1 = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  if (i === iR1 + 1) swapAt(iR1, 'swap IsCpos');
  else if (iR1 === i + 1) swapAt(i, 'swap IsCpos');
}
show('swapped');

// Now IsCpo(i;r) is left of IsCpo(r1). Bubble IsCpo(i;r) RIGHT past IsCpo(r1), Pc, ... to In
// First check IsCpo(i) past IsCpo(r1) — already swapped so Is(i) is left.
// Move Is(i) right all the way past Cpo etc.
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  if (i === iIn + 1) {
    console.log('at In');
    break;
  }
  if (i < iIn && swapAt(i, `Is(i)R ${kk(A[i + 1]!)}`)) continue;
  console.log('blocked at', kk(A[i + 1]!));
  // try park blocker
  break;
}
show('after Is(i) bubble');

// Probe IsCpo(i)|Cpo in THIS exact state if still blocked
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  if (i >= 0 && kk(A[i + 1]!) === kk('Cpo(r)')) {
    console.log('still Is|Cpo');
    // park nPu? or unfold Cpo via rcpo25
  }
  // list ok around Is(i)
  for (let j = Math.max(0, i - 1); j < Math.min(A.length - 1, i + 3); j++) {
    const n = A.slice();
    [n[j], n[j + 1]] = [n[j + 1]!, n[j]!];
    const h = just(thm, cur, join(n), hyp);
    console.log(`  ${j}: ${kk(A[j]!)}↔${kk(A[j + 1]!)}`, h ?? 'null');
  }
}
