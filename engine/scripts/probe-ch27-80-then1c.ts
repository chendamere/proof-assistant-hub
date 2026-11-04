import { just, ensure, fingerprint as fp, stepsFor, hypFor } from './ch27-lab';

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

const then = stepsFor(80, 'then');
const hyp = hypFor(80, 0);
const L = then[1]!,
  R = then[2]!;

let cur = L;
const path: string[] = [];
function go(next: string, lab: string) {
  const j = just(80, cur, next, hyp);
  console.log(lab, j ?? 'FAIL');
  if (!j) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}
function swap(i: number, lab?: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), lab || `swap${i}`);
}

console.log('start', split(cur).map(kk).join('|'));
// Path A: IsCpo past In first (rcpo-13), then IsCpo past nPu
// L: nPu, In, IsCpo
swap(1, 'In<->IsCpo rcpo-13?');
console.log(split(cur).map(kk).join('|'));
swap(0, 'nPu<->IsCpo');
console.log(split(cur).map(kk).join('|'));
// Now IsCpo, nPu, In, nPc, Pc, r10Pu, Cpo, rOn, Rcpo, ...
// R wants: In, IsCpo, Pc, r10Pu, nPc, nPu, Cpo, rOn, Rcpo, ...

// Bubble In left past nPu? next-order-21 reverse: nPu, In <-> In, nPu — we want In left of IsCpo
// IsCpo, nPu, In -> IsCpo, In, nPu via next-order-21
swap(1, 'nPu<->In');
console.log(split(cur).map(kk).join('|'));
// IsCpo, In, nPu, ...
// In past IsCpo via rcpo-13
swap(0, 'IsCpo<->In');
console.log(split(cur).map(kk).join('|'));
// In, IsCpo, nPu, nPc, Pc, r10Pu, Cpo, rOn, Rcpo
// Need: In, IsCpo, Pc, r10Pu, nPc, nPu, ...
// Bubble nPc right past Pc and r10Pu? Or bubble Pc/r10Pu left past nPc
// Current: In, IsCpo, nPu, nPc, Pc, r10Pu, Cpo(r), r On, Rcpo, ...
// Target: In, IsCpo, Pc, r10Pu, nPc, nPu, Cpo(r), r On, Rcpo, ...

// Move nPu right past nPc: In, IsCpo, nPc, nPu, Pc, ...
swap(2, 'nPu<->nPc');
console.log(split(cur).map(kk).join('|'));
// Move nPu right past Pc
swap(3, 'nPu<->Pc');
console.log(split(cur).map(kk).join('|'));
// Move nPu right past r10Pu
swap(4, 'nPu<->r10Pu');
console.log(split(cur).map(kk).join('|'));
// Now: In, IsCpo, nPc, Pc, r10Pu, nPu, Cpo, rOn, Rcpo
// Need nPc after r10Pu: bubble nPc right past Pc, r10Pu
swap(2, 'nPc<->Pc');
console.log(split(cur).map(kk).join('|'));
swap(3, 'nPc<->r10Pu');
console.log(split(cur).map(kk).join('|'));
// In, IsCpo, Pc, r10Pu, nPc, nPu, Cpo, rOn, Rcpo — matches R?
console.log('match', fp(cur) === fp(R));
if (fp(cur) !== fp(R)) {
  console.log('cur', split(cur).map(kk).join('|'));
  console.log('R  ', split(R).map(kk).join('|'));
  console.log('final hop', just(80, cur, R, hyp));
}
console.log('mids', path.length - (fp(path[path.length - 1]!) === fp(R) ? 1 : 0));
