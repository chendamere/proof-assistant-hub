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
function bubbleLeft(item: string, untilAfter: string, label: string) {
  for (let g = 0; g < 20; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(untilAfter));
    if (i < 0 || j < 0) return false;
    if (i === j + 1 || i <= j) {
      console.log(label, 'OK');
      return true;
    }
    const n = [...A];
    [n[i - 1], n[i]] = [n[i]!, n[i - 1]!];
    if (!go(join(n), `${label}#${g}`)) return false;
  }
  return false;
}
function bubbleRight(item: string, untilBefore: string, label: string) {
  for (let g = 0; g < 25; g++) {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk(item));
    const j = A.findIndex((x) => kk(x) === kk(untilBefore));
    if (i < 0 || j < 0) return false;
    if (i === j - 1 || i >= j) {
      console.log(label, 'OK');
      return true;
    }
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!go(join(n), `${label}#${g}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`)) return false;
  }
  return false;
}

// seed 1-7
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
  go(join(n), '6');
}
bubbleLeft('r_10 \\Pu', 'IsCpo(i;r_10)', '7');
show('after 7');

// Bubble Pu right until before Rcpo
bubbleRight('r_10 \\Pu', 'Rcpo(i;r_10)', '8 Pu→Rcpo');
show('after 8');

// Move Pu|Rcpo to just before Tm (end)
for (const tok of [
  'r_1 \\Pc r_10',
  'IsCpo(r_1;r)',
  'Cpo(r_10)',
  'r_10 \\On',
  'Rcpo(r_1;r)',
  'r_1 \\Os',
]) {
  // swap Rcpo past tok if adjacent: ...Pu|Rcpo|tok → ...Pu|tok|Rcpo then Pu past tok
  const A = split(s);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  if (iRc >= 0 && iRc + 1 < A.length && kk(A[iRc + 1]!) === kk(tok)) {
    const n = [...A];
    [n[iRc], n[iRc + 1]] = [n[iRc + 1]!, n[iRc]!];
    go(join(n), `9a Rcpo past ${tok}`);
    // also move Pu past tok if now Pu|tok|Rcpo
    const B = split(s);
    const iPu = B.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (iPu >= 0 && kk(B[iPu + 1]!) === kk(tok)) {
      const m = [...B];
      [m[iPu], m[iPu + 1]] = [m[iPu + 1]!, m[iPu]!];
      go(join(m), `9b Pu past ${tok}`);
    }
  } else {
    console.log('9 skip', tok, 'around', A.slice(iRc, iRc + 3).map(kk));
  }
}
show('after 9');

// Drop Rcpo
{
  const A = split(s);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0 && kk(A[iPu + 1]!) === kk('Rcpo(i;r_10)')) {
    const n = [...A];
    n.splice(iPu + 1, 1);
    go(join(n), '10 drop Rcpo');
  } else console.log('10 no Pu|Rcpo', A.map(kk).join(' | '));
}
show('after 10');

// Now reorder without Rcpo toward tgt without Rcpo then re-add
// tgt has Rcpo - we'll re-add at end
const tgtNoRcpo = (() => {
  const A = split(tgt).filter((x) => kk(x) !== kk('Rcpo(i;r_10)'));
  return join(A);
})();
console.log('tgtNoRcpo', split(tgtNoRcpo).map(kk).join(' | '));

const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 400; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  // re-add Rcpo if Pu| and missing Rcpo(i;r10) and positions otherwise match
  {
    const hasRcpo = A.some((x) => kk(x) === kk('Rcpo(i;r_10)'));
    const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
    if (!hasRcpo && iPu >= 0) {
      const n = [...A];
      n.splice(iPu + 1, 0, 'Rcpo(i;r_10)');
      if (just(81, s, join(n), hyp)) {
        s = fp(join(n));
        path.push(s);
        console.log('re-add Rcpo');
        continue;
      }
    }
  }
  // drop Pu via Is|Pu|Rcpo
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
  // drop lone Pu at end via rcpo-3 reverse needs Is — try undup? or drop Pu| with Is elsewhere via rcpo-3 when brought together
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
    // allow r10 Pu to move even if not in goal
    const p0 = pos.get(k0)?.[u0] ?? (k0 === kk('r_10 \\Pu') ? 100 : null);
    const p1 =
      pos.get(k1)?.[used.get(k1) ?? 0] ?? (k1 === kk('r_10 \\Pu') ? 100 : null);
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
