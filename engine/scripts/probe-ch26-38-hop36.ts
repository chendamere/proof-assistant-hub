import { stepsFor, fingerprint as fp, ensure, just } from './ch26-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0;
  let start = 0;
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
function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}

const steps = stepsFor(38, 'base');
let cur = steps[36]!;
const R = steps[37]!;
console.log('=== L ===');
split(cur).forEach((a, i) => console.log(i, a));
console.log('=== R ===');
split(R).forEach((a, i) => console.log(i, a));

// Replay finish-base path for 36
{
  let guard = 0;
  while (guard++ < 10) {
    const a = split(cur);
    const i1 = find(a, 'n_1 \\Pu');
    const i2 = find(a, 'n_2 \\Pu');
    if (i2 === i1 + 1) break;
    [a[i1], a[i1 + 1]] = [a[i1 + 1]!, a[i1]!];
    const next = join(a);
    console.log('bubble', hop(cur, next), fp(next));
    cur = next;
  }
}
{
  const a = split(cur);
  a.splice(find(a, 'n_2 \\Pu') + 1, 0, 'n_2 \\Pu');
  const next = join(a);
  console.log('dup', hop(cur, next));
  cur = next;
}
{
  const a = split(cur);
  const i1 = find(a, 'n_1 \\Pu');
  a.splice(i1 + 1, 1);
  a.splice(i1 + 1, 0, 'n_1 \\Pe n_2');
  const next = join(a);
  console.log('null62', hop(cur, next));
  cur = next;
}
{
  let guard = 0;
  while (guard++ < 15) {
    const a = split(cur);
    const iPe = find(a, 'n_1 \\Pe n_2');
    const iOs = find(a, 'n_1 \\Os');
    if (iPe + 1 === iOs || iPe > iOs) break;
    [a[iPe], a[iPe + 1]] = [a[iPe + 1]!, a[iPe]!];
    const next = join(a);
    console.log('bubblePe', hop(cur, next));
    cur = next;
  }
}
console.log('=== AFTER ===');
split(cur).forEach((a, i) => console.log(i, a));
console.log('fp match', fp(cur) === fp(R));
console.log('final hop', hop(cur, R));
if (fp(cur) !== fp(R)) {
  const A = split(cur), B = split(R);
  console.log('len', A.length, B.length);
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    if (kk(A[i] ?? '') !== kk(B[i] ?? '')) console.log('diff', i, A[i], '|', B[i]);
  }
}
