/**
 * Probe fail 0 with pattern1: rcpo-13 / IsCpo↔nPu / In past nPu / rename.
 */
import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab';
import { theorems } from '../../src/data/theorems';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const thm = 82;
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then');
let cur = steps[0]!;
const R = steps[1]!;

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}

// Show rcpo-13
const r13 = theorems.find((t) => t.id.includes('recursive-function-rcpo-13'));
console.log('rcpo-13', r13?.id, r13?.leftSide, '=>', r13?.rightSide);

const r4 = theorems.filter((t) => /recursive-function-rcpo-1[0-5]/.test(t.id));
for (const t of r4) console.log(t.id, ':', t.leftSide.slice(0, 60), '=>', t.rightSide.slice(0, 60));

// From L: try all legal adjacent swaps
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// After In/nPu swap
{
  const A = split(cur);
  [A[0], A[1]] = [A[1]!, A[0]!];
  go(join(A), 'In/nPu');
}
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap2', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// Try: unfold IsCpo first from original
cur = steps[0]!;
{
  const A = split(cur);
  // swap In/nPu first
  [A[0], A[1]] = [A[1]!, A[0]!];
  go(join(A), 'In/nPu again');
}
// Now try rcpo-13 style: maybe IsCpo(i;r) , i nPu <-> something involving Cpo?
// Or: move IsCpo left of In first? In, nPu, IsCpo -> In, IsCpo, nPu needs IsCpo↔nPu
// Try drop Rcpo via null, reorder, restore (pattern 4)
{
  const A = split(cur);
  // null Rcpo(i_1) via ~ (thm 52)
  const i = A.findIndex((x) => /^Rcpo\(i_1/.test(x));
  const n = A.slice();
  n[i] = '\\sim';
  go(join(n), 'null Rcpo(i_1) via ~');
}

// Try from L: IsCpo past nPu using intermediate with only nPu adjacent after moving IsCpo via unfold
cur = steps[0]!;
{
  // Start: nPu, In, IsCpo(i_1), ...
  // Swap IsCpo left past In? Need In next to IsCpo - currently In next to nPu.
  // Path: nPu, In, IsCpo -> nPu, IsCpo, In (IsCpo past In?) then IsCpo, nPu, In then IsCpo, In, nPu
  const A = split(cur);
  // first swap In <-> IsCpo? positions 1 and 2
  const n = A.slice();
  [n[1], n[2]] = [n[2]!, n[1]!];
  go(join(n), 'In <-> IsCpo while nPu left');
}

// Try create-copy style rename: In Ps i -> In Ps i_1 with other changes
cur = steps[0]!;
{
  // Maybe: i_1 nPu, In Ps i -> somehow uses next-order that renames
  // Check what rules match a crafted mid with rename already done + nPu bubbled one step
  const mids = [
    // rename only after swap
    ',\\In \\Ps i,i_1 \\nPu,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
    ',\\In \\Ps i_1,i_1 \\nPu,IsCpo(i_1;r_10),IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
    // Pattern1 exact order from similar cleared thms: first rcpo-13
    // Looking at lines 84-88 of earlier grep - that was a working pattern in tex:
    // i nPu, In Ps i, IsCpo -> i nPu, IsCpo, In -> IsCpo, i nPu, In -> IsCpo, In, i nPu -> In, IsCpo, i nPu
  ];
  // Apply from L the pattern from thm around line 84
  const path = [
    ',i_1 \\nPu,IsCpo(i_1;r_10),\\In \\Ps i,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
    ',IsCpo(i_1;r_10),i_1 \\nPu,\\In \\Ps i,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
    ',IsCpo(i_1;r_10),\\In \\Ps i,i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
    ',\\In \\Ps i,IsCpo(i_1;r_10),i_1 \\nPu,IsCpo(i_2;r_20),i_1 \\nPc r_20,i_2 \\nPc r_10,r_10 \\nPc r_20,r_1 \\Pc r_10,r_2 \\Pc r_20,i_1 \\Pne i_2,r_1 \\Pne r_2,Rcpo(i_1;r_10),Rcpo(i_2;r_20),',
  ];
  for (const p of path) {
    if (!go(p, 'pat ' + fp(p).slice(0, 40))) break;
  }
}

// After gradual, bubble nPu right and rename
console.log('--- after gradual ---');
console.log(split(cur).map(kk).join(' | '));
{
  // Try rename now
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  if (i >= 0) {
    const n = A.slice();
    n[i] = '\\In \\Ps i_1';
    go(join(n), 'rename after gradual');
  }
}

// List swaps
{
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log('swap3', i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// Bubble nPu right
{
  let guard = 0;
  while (guard++ < 20) {
    const A = split(cur);
    const i = A.findIndex((x) => kk(x) === kk('i_1 \\nPu'));
    if (i < 0 || i + 1 >= A.length || /^Rcpo/.test(A[i + 1]!)) break;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `bub ${kk(A[i + 1]!)}`)) break;
  }
}
console.log('match R?', fp(cur) === fp(R));
console.log('cur', fp(cur));
console.log('R  ', fp(R));
