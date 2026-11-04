import fs from 'fs';
import { just, fingerprint as fp, ensure, stepsFor, dumpFails } from './ch27-lab';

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
function hop(a: string, b: string) {
  return just(80, a, b, null);
}
function must(a: string, b: string, lab: string) {
  const j = hop(a, b);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
}

const steps = stepsFor(80, 'base').map(fp);
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) if (!hop(steps[i]!, steps[i + 1]!)) fails.push(i);
console.log('fails', fails);
const i = fails[0]!;
const L = steps[i]!,
  R = steps[i + 1]!;
let cur = L;
const mids: string[] = [];
const go = (n: string, lab: string) => {
  must(cur, n, lab);
  cur = fp(n);
  mids.push(cur);
};

// Pc, Pu, Pu, Ps, ... → Pu, Pc, Pu, Ps
{
  const a = split(cur);
  [a[0], a[1]] = [a[1]!, a[0]!];
  go(join(a), 's0');
}
// → Pu, Pu, Pc, Ps
{
  const a = split(cur);
  const iPc = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  [a[iPc], a[iPc + 1]] = [a[iPc + 1]!, a[iPc]!];
  go(join(a), 's1');
}
// → Pu, Pu, Ps, Pc
{
  const a = split(cur);
  const iPc = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  [a[iPc], a[iPc + 1]] = [a[iPc + 1]!, a[iPc]!];
  go(join(a), 's2');
}
// drop Pc
{
  const a = split(cur);
  a.splice(
    a.findIndex((x) => kk(x) === 'r_1\\Pcr_10'),
    1
  );
  go(join(a), 'dropPc');
}
// 196 Ps→Pc
{
  const a = split(cur);
  a[a.findIndex((x) => kk(x) === 'r_1\\Psr_10')] = 'r_1 \\Pc r_10';
  go(join(a), '196');
}
must(cur, R, 'toR');
// mids exclude R
const insert = mids.filter((m) => fp(m) !== fp(R));
steps.splice(i + 1, 0, ...insert);

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::80::'))!;
ind.proofs[key][0].base = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('inserted', insert.length);
dumpFails(80, 'base');
