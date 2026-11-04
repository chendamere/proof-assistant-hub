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
    console.log(label, 'missing');
    return false;
  }
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}
function bubbleLeft(item: string, untilAfter: string, label: string) {
  // bubble item leftward until it is immediately after untilAfter
  for (let g = 0; g < 20; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(untilAfter));
    if (i < 0 || j < 0) {
      console.log(label, 'missing');
      return false;
    }
    if (i === j + 1) {
      console.log(label, 'OK');
      return true;
    }
    if (i <= j) {
      console.log(label, 'already at/before');
      return true;
    }
    // swap with previous
    const n = [...A];
    [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
    if (!go(join(n), `${label}#${g}: ${kk(A[i - 1]!)}↔${kk(A[i]!)}`)) return false;
  }
  return false;
}

// seed 1-6 same as bc
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '1');
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j || i === j + 1) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `2#${g}`)) break;
}
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('i \\On'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `3#${g}`)) break;
}
go(s.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,'), '4');
{
  const A = split(s);
  const i0 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(i0, 4, A[i0 + 1]!, A[i0 + 2]!, A[i0 + 3]!, A[i0]!);
  go(join(n), '5');
}
{
  const A = split(s);
  const n = [...A];
  n.splice(0, 3, A[2]!, A[0]!, A[1]!);
  go(join(n), '6 Is leapfrog');
}
show('after 6');

// Bubble Pu left until after Is
bubbleLeft('r_10 \\Pu', 'IsCpo(i;r_10)', '7 Pu→Is');
show('after 7');

// Bubble Rcpo left until after Pu (or after Is if Pu dropped)
bubbleLeft('Rcpo(i;r_10)', 'r_10 \\Pu', '8 Rcpo→Pu');
show('after 8');

// Drop Pu
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[i + 1]!) === kk('r_10 \\Pu') && kk(A[i + 2]!) === kk('Rcpo(i;r_10)')) {
    const n = [...A];
    n.splice(i + 1, 1);
    go(join(n), '9 drop Pu');
  } else console.log('no drop', A.slice(i, i + 4).map(kk));
}
show('after 9');

// Now Is|Rcpo|... need Rcpo past to before Cpo, and Is past Pc|Is(r1)
// Find Pc and arrange
{
  const A = split(s);
  console.log('full', A.map(kk).join(' | '));
}

// Bubble Rcpo right past stuff until before Cpo(r10), getting Is next to Pc
// Actually tgt: nPcr|Pc|Is(r1)|Is|Rcpo — so need to restore left prefix and reorder middle

const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 300; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  {
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (
      i >= 0 &&
      kk(A[i + 1]!) === kk('r_10 \\Pu') &&
      kk(A[i + 2]!) === kk('Rcpo(i;r_10)')
    ) {
      const n = [...A];
      n.splice(i + 1, 1);
      if (just(81, s, join(n), hyp)) {
        s = fp(join(n));
        path.push(s);
        console.log('drop Pu');
        continue;
      }
    }
  }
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
    if (k0 === kk('r_10 \\Pu') || k1 === kk('r_10 \\Pu')) continue;
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(81, s, join(n), hyp)) continue;
    s = fp(join(n));
    path.push(s);
    console.log('g', k0, '↔', k1);
    moved = true;
    break;
  }
  if (!moved) {
    console.log('stuck', split(s).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH?', fp(s) === fp(tgt), path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
