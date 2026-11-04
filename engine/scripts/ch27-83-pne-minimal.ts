import { just, fingerprint as fp, ensure } from './ch27-lab';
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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

// Build path: start from 8-IsCpo cur, soft-drop extras to minimal cluster, add Pne, restore
const { cur: start } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8')
) as { cur: string };

const keep = new Set(
  [
    'i_1 \\Ps i_2',
    'r_2 \\Ps r_20',
    'IsCpo(i_2;r_20)',
    'Rcpo(i_2;r_20)',
  ].map(kk)
);

// Try soft-dropping one IsCpo at a time (IsCpo -> nPc via soft1)
let c = start;
const path = [c];
function go(n: string, label: string) {
  const j = hop(c, n);
  console.log(label, j);
  if (!j) return false;
  c = fp(n);
  path.push(c);
  return true;
}

// Soft drop IsCpo(i1;r10) -> i1 nPc r10
for (const is of [
  'IsCpo(i_1;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(j_2;r_10)',
  'IsCpo(i_1;r_20)',
  'IsCpo(j_1;r_20)',
  'IsCpo(j_2;r_20)',
  'IsCpo(i_2;r_10)',
]) {
  const A = split(c);
  const idx = A.findIndex((x) => kk(x) === kk(is));
  if (idx < 0) continue;
  const m = is.match(/^IsCpo\(([^;]+);([^)]+)\)$/)!;
  const B = A.slice();
  B[idx] = `${m[1]} \\nPc ${m[2]}`;
  if (!go(join(B), 'soft drop ' + is)) {
    // try remove entirely
    const C = A.slice();
    C.splice(idx, 1);
    go(join(C), 'hard drop ' + is);
  }
}

console.log('after drops', split(c).join(' | '));
{
  const A = split(c);
  const B = [...A, 'r_2 \\Pne i_1'];
  console.log('add Pne now', hop(c, join(B)));
}

// Also try keeping ALL but soft-dropping other Rcpos  
c = start;
for (const rc of ['Rcpo(i_1;r_10)', 'Rcpo(j_1;r_10)', 'Rcpo(j_2;r_20)']) {
  const A = split(c);
  const idx = A.findIndex((x) => kk(x) === kk(rc));
  if (idx < 0) continue;
  const B = A.slice();
  B.splice(idx, 1);
  go(join(B), 'drop ' + rc);
}
console.log('after Rcpo drops', split(c).filter((x) => /Rcpo|Ps|IsCpo\(i_2/.test(x)).join(' | '));
{
  const A = split(c);
  const B = [...A, 'r_2 \\Pne i_1'];
  console.log('add Pne after Rcpo drops', hop(c, join(B)));
}

// Binary: which single extra blocks soft add?
c = start;
const extras = split(c).filter((x) => !keep.has(kk(x)));
console.log('\\nextras count', extras.length);
for (const ex of extras) {
  const items = split(c).filter((x) => kk(x) !== kk(ex));
  // ensure keep still present
  if (![...keep].every((k) => items.some((x) => kk(x) === k))) continue;
  const a = fp(join(items));
  const b = fp(join([...items, 'r_2 \\Pne i_1']));
  const j = hop(a, b);
  if (j) console.log('removing enables:', ex, j);
}
// remove all extras
{
  const items = split(c).filter((x) => keep.has(kk(x)));
  console.log(
    'only keep',
    hop(fp(join(items)), fp(join([...items, 'r_2 \\Pne i_1'])))
  );
}
