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
const mids: string[] = [];
function go(nxt: string, label: string) {
  const j = just(81, cur, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log('  L', split(cur).map(kk).join(' | '));
    console.log('  R', split(nxt).map(kk).join(' | '));
    return false;
  }
  cur = fp(nxt);
  mids.push(cur);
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

// 63-style via thm-R-i-null with r10 Pu:
// Is|Pu|Rcpo → Pu|Is|Rcpo → Pu|Rcpo|Is → drop Rcpo → reorder → re-add

// 1. Is past Pu? Actually swap Is with Pu: positions Is, Pu adjacent
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // expect Is|Pu|Rcpo
  if (!swapAt(iIs, '1 Pu past Is (Is|Pu → Pu|Is)')) process.exit(1);
}
// 2. Is past Rcpo: Pu|Is|Rcpo → Pu|Rcpo|Is
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (!swapAt(iIs, '2 Is past Rcpo')) process.exit(1);
}
show('Pu|Rcpo|Is contig');

// 3. Drop Rcpo via thm-R-i-null
{
  const A = split(cur);
  const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
  const n = [...A];
  n.splice(iRc, 1);
  if (!go(join(n), '3 drop Rcpo via R-i-null')) process.exit(1);
}
show('after drop Rcpo');

// Now: nPcr|Pu|Is|Pc|Is(r1)|Cpo|On|Rcpo(r1) with iOn etc.
// Want: nPcr|Pc|Is(r1)|Is|Rcpo|Cpo|On|Rcpo(r1)
// Drop Pu too? or keep for re-add

// Move Is past Pc — may need no nPcr left / park nPcr
// First try Is past Pc directly
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('neighbors', kk(A[iIs - 1]!), kk(A[iIs]!), kk(A[iIs + 1]!));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs, '4a Is past Pc')) {
      // park Pu left or drop Pu
    }
  }
}

// If Pu between Is and Pc: Pu|Is|Pc — move Pu past Is first already done... 
// After drop: expect ...|nPcr|Pu|Is|Pc|...
// Maybe Pu blocks Is↔Pc. Drop Pu or move Pu past Pc.
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0 && kk(A[iPu + 1]!) === kk('IsCpo(i;r_10)')) {
    // try Pu past Is already have Pu|Is. Move Pu left past nPcr
    if (iPu > 0 && kk(A[iPu - 1]!) === kk('r_10 \\nPc r')) {
      if (!swapAt(iPu - 1, '4b Pu past nPcr (nPcr|Pu → Pu|nPcr)')) {
        /* continue */
      }
    }
  }
}
show('mid');

// Try drop Pu with... without Rcpo, rcpo-3 needs Rcpo. Just leave Pu.
// Move Pu right past Is then past Pc?
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0 && kk(A[iPu + 1]!) === kk('IsCpo(i;r_10)')) {
    if (!swapAt(iPu, '4c Is past Pu back to Is|Pu|Pc')) {
      /* */
    }
  }
}
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0 && kk(A[iPu + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iPu, '4d Pu past Pc')) {
      /* */
    }
  }
}
show('after Pu moves');

// Is past Pc now?
{
  const A = split(cur);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    if (!swapAt(iIs, '5 Is past Pc')) process.exit(1);
  } else {
    console.log('Is not before Pc', kk(A[iIs]!), kk(A[iIs + 1]!));
  }
}
show('after Is past Pc');
console.log('tgt', split(TARGET).map(kk).join(' | '));
console.log('cur', split(cur).map(kk).join(' | '));
