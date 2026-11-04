import { just, ensure, stepsFor } from './ch26-lab';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok);
  return i;
}

const steps = stepsFor(38, 'base');
let cur = steps[59]!;
const R = steps[60]!;

function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

for (const n of ['n_1', 'n_2'] as const) {
  // Bubble On right until before Os
  let guard = 0;
  while (guard++ < 20) {
    const a = split(cur);
    const iOn = find(a, `${n} \\On`);
    const iOs = find(a, `${n} \\Os`);
    if (iOn + 1 === iOs) break;
    if (iOn > iOs) throw new Error('On after Os');
    [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
    go(join(a), `bubble ${n} On right ${guard}`);
  }
  {
    const a = split(cur);
    const iOn = find(a, `${n} \\On`);
    if (kk(a[iOn + 1]!) !== kk(`${n} \\Os`)) throw new Error('not before Os');
    a.splice(iOn, 1);
    go(join(a), `release-next ${n}`);
  }
}
console.log('match', hop(cur, R) ?? (kk(cur) === kk(R) ? 'same' : 'need reorder'));
console.log('cur', cur);
console.log('R  ', R);
