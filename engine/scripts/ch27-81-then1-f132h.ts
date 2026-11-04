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

show('L132');

// Is|Pu|Rcpo → Is|Rcpo|Pu via rcpo-9
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (!swapAt(iPu, '1 Rcpo past Pu (Is|Pu|Rcpo → Is|Rcpo|Pu)')) process.exit(1);
}
show('Is|Rcpo|Pu');

// Drop Rcpo with R-i-null: Is|Rcpo|Pu → Is|Pu
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = [...A];
  n.splice(iRc, 1);
  if (!go(join(n), '2 drop Rcpo (Is|Rcpo|Pu → Is|Pu)')) {
    // try Pu|Rcpo order: move Pu left past Rcpo first — already was Is|Pu|Rcpo
    // try Rcpo|Pu without Is: Is past Rcpo first
  }
}

// If drop failed, Is past Rcpo: Is|Rcpo|Pu → Rcpo|Is|Pu
{
  if (split(cur).some((x) => kk(x).includes('Rcpo(i;'))) {
    const A = split(cur);
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (kk(A[iIs + 1]!) === kk('Rcpo(i;r_10)')) {
      if (!swapAt(iIs, '2b Is past Rcpo → Rcpo|Is|Pu')) process.exit(1);
    }
    // Now Rcpo|Is|Pu — need Pu|Rcpo: move Pu left past Is then past Rcpo? or Is past Pu: Rcpo|Pu|Is
    {
      const B = split(cur);
      const iIs2 = B.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      if (kk(B[iIs2 + 1]!) === kk('r_10 \\Pu')) {
        if (!swapAt(iIs2, '2c Pu past Is → Rcpo|Pu|Is')) process.exit(1);
      }
    }
    show('Rcpo|Pu|Is?');
    {
      const B = split(cur);
      const iRc = B.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
      const n = [...B];
      n.splice(iRc, 1);
      if (!go(join(n), '2d drop Rcpo')) process.exit(1);
    }
  }
}
show('after drop');

// Reorder toward nPcr|Pc|Is(r1)|Is|... then re-add Rcpo
// Current likely: nPcr|Is|Pu|Pc|Is(r1)|Cpo|On|Rcpo(r1) or Pu|Is|Pc|...

// Drop or park Pu; Is past Pc
{
  const A = split(cur);
  console.log('items', A.map(kk).join(' | '));
}

// If Is|Pu|Pc: move Pu past Pc or drop — without Rcpo can't rcpo-3 drop
// Pu past Pc?
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0 && kk(A[iPu + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iPu, '3 Pu past Pc')) {
      /* */
    }
  } else if (iPu >= 0 && kk(A[iPu - 1]!) === kk('IsCpo(i;r_10)') && kk(A[iPu + 1]!) === kk('r_1 \\Pc r_10')) {
    // Is|Pu|Pc — Pu past already next. Try Is|Pc by swapping Pu past... 
    if (!swapAt(iPu, '3b Pu past Pc from Is|Pu|Pc')) {
      // try Is past Pu first if Pu|Is|Pc
    }
  } else if (iPu >= 0 && kk(A[iPu + 1]!) === kk('IsCpo(i;r_10)')) {
    // Pu|Is|Pc
    if (!swapAt(iPu, '3c Is past Pu → Is|Pu|Pc')) {
      /* */
    }
  }
}
show('pre Is-Pc');

{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs, '4 Is past Pc')) process.exit(1);
  } else if (kk(A[iIs + 1]!) === kk('r_10 \\Pu') && kk(A[iIs + 2]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs + 1, '4a Pu past Pc')) process.exit(1);
    const B = split(cur);
    const j = B.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (!swapAt(j, '4b Is past Pc')) process.exit(1);
  } else {
    console.log('unexpected', kk(A[iIs]!), kk(A[iIs + 1]!), kk(A[iIs + 2]!));
  }
}
show('after Is past Pc');

// Is past Is(r1) or get Is(r1) left of Is
{
  const A = split(cur);
  // expect ...|Pc|Is|Is(r1)|... or Pc|Is|Pu|Is(r1)
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iIs, '5 Is past Is(r1)')) process.exit(1);
  } else if (kk(A[iIs + 1]!) === kk('r_10 \\Pu') && kk(A[iIs + 2]!) === kk('IsCpo(r_1;r)')) {
    if (!swapAt(iIs + 1, '5a Pu past Is(r1)')) process.exit(1);
    if (!swapAt(iIs, '5b Is past Is(r1)')) process.exit(1);
  } else {
    console.log('Is neighbors', A.slice(iIs, iIs + 4).map(kk).join(' | '));
  }
}
show('cluster');
console.log('tgt', split(TARGET).map(kk).join(' | '));

// Re-add Rcpo: need Pu|Rcpo or Is|iPu|Rcpo
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // want Is|Rcpo after Is — insert Rcpo after Is if Pu adjacent
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  console.log('Pu at', iPu, 'Is at', iIs);
  if (iPu >= 0) {
    // ensure Pu next to where Rcpo goes
    // Target: ...|Is|Rcpo|... with Pu somewhere for null re-add: Pu|Rcpo or Is|Pu|Rcpo
    const n = [...A];
    // try insert Rcpo after Pu
    n.splice(iPu + 1, 0, 'Rcpo(i;r_10)');
    if (!go(join(n), '6 re-add Rcpo after Pu')) {
      const n2 = [...A];
      n2.splice(iIs + 1, 0, 'Rcpo(i;r_10)');
      if (!go(join(n2), '6b re-add Rcpo after Is')) process.exit(1);
    }
  }
}
show('after re-add');
console.log('match?', fp(cur) === fp(TARGET));
console.log('cur', split(cur).map(kk).join(' | '));
console.log('tgt', split(TARGET).map(kk).join(' | '));
