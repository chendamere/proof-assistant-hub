import { just, hypFor, fingerprint as fp, ensure, stepsFor, dumpFails } from './ch27-lab';
import fs from 'fs';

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
const hyp = hypFor(thm, 0);
const R0 = stepsFor(thm, 'then', 0).map(fp);
const fi = R0.findIndex((_, i) => i + 1 < R0.length && !just(thm, R0[i]!, R0[i + 1]!, hyp));
const R = R0[fi + 1]!;
let cur = R0[fi]!;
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

function show(label: string) {
  console.log(label, split(cur).map(kk).join(' | '));
}

// 1 reverse nsiin
{
  const A = split(cur);
  const n = A.slice();
  n.splice(4, 2, '\\In \\Ps r_1', 'r_1 \\On');
  go(join(n), 'rev-nsiin');
}
show('1');

// 2 bubble nPc right past Cpo, rOn (to clear between nPu and Cpo cluster)
{
  // nPu | nPc | Cpo | rOn | In | r1On | ...
  for (const _ of [0, 1]) {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
    const n = A.slice();
    [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
    if (!go(join(n), `nPc right past ${kk(A[iNpc + 1]!)}`)) break;
  }
}
show('2');

// 3 bubble In right past r1On, IsCpo, Pc, ... toward end? Or past r1On only to reunite Ons
// Current: nPu | Cpo | rOn | In | r1On | IsCpo | Pc | ...
// Want nPu | Cpo | rOn | r1On | ... for rcpo-25, so move In right past r1On
{
  const A = split(cur);
  const iIn = A.findIndex((x) => /^\\In/.test(x));
  const n = A.slice();
  [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
  go(join(n), `In right past ${kk(A[iIn + 1]!)}`);
}
show('3');
// nPu | Cpo | rOn | r1On | In | IsCpo | Pc | r10Pu | Cpo10 | On10 | Rcpo

// 4 Move Rcpo left past On10, Cpo10, r10Pu, Pc, IsCpo, In to sit after r1On
{
  for (let g = 0; g < 20; g++) {
    const A = split(cur);
    const iRcpo = A.findIndex((x) => /^Rcpo\(/.test(x));
    const iOn = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
    if (iRcpo < 0 || iOn < 0 || iRcpo === iOn + 1) break;
    const n = A.slice();
    [n[iRcpo - 1], n[iRcpo]] = [n[iRcpo]!, n[iRcpo - 1]!];
    if (!go(join(n), `Rcpo left past ${kk(A[iRcpo - 1]!)}`)) {
      console.log('Rcpo blocked by', kk(A[iRcpo - 1]!));
      // list swaps involving Rcpo
      for (let i = 0; i + 1 < A.length; i++) {
        if (!/^Rcpo\(/.test(A[i]!) && !/^Rcpo\(/.test(A[i + 1]!)) continue;
        const n2 = A.slice();
        [n2[i], n2[i + 1]] = [n2[i + 1]!, n2[i]!];
        const h = just(thm, cur, join(n2), hyp);
        if (h) console.log('  rcpo-swap', i, kk(A[i]!), h);
      }
      break;
    }
  }
}
show('4');

// Try rcpo-25 fold if contiguous
{
  const A = split(cur);
  const i = A.findIndex(
    (_, idx) =>
      kk(A[idx]!) === kk('r_1 \\nPu') &&
      kk(A[idx + 1]!) === kk('Cpo(r)') &&
      kk(A[idx + 2]!) === kk('r \\On') &&
      kk(A[idx + 3]!) === kk('r_1 \\On') &&
      /^Rcpo\(/.test(A[idx + 4]!)
  );
  console.log('rcpo25 idx', i);
  if (i >= 0) {
    const n = A.slice();
    n.splice(i + 1, 3); // drop Cpo, rOn, r1On
    go(join(n), 'rcpo-25 fold');
  }
}
show('5');
console.log('path len', path.length, 'atR', fp(cur) === fp(R));
