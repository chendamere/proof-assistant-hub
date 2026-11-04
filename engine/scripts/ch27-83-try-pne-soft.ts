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
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

const { cur } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-prefix.json', 'utf8')
) as { cur: string };

// Pattern: i Ps i0, r Ps r0, IsCpo(i0;r0), Rcpo(i0;r0) ~ r Pne i
// Try: i1 Ps i2, r1 Ps r10 — but IsCpo/Rcpo need (i2;r10) — we have IsCpo(i2;r10), need Rcpo(i2;r10) — we have Rcpo(i2;r20) only

console.log(
  'minimal soft Pne',
  hop(
    fp(',i_1 \\Ps i_2,r_1 \\Ps r_10,IsCpo(i_2;r_10),Rcpo(i_2;r_10),'),
    fp(',i_1 \\Ps i_2,r_1 \\Ps r_10,IsCpo(i_2;r_10),Rcpo(i_2;r_10),r_1 \\Pne i_1,')
  )
);

console.log(
  'with i1;r10',
  hop(
    fp(',x \\Ps i_1,r_1 \\Ps r_10,IsCpo(i_1;r_10),Rcpo(i_1;r_10),'),
    fp(',x \\Ps i_1,r_1 \\Ps r_10,IsCpo(i_1;r_10),Rcpo(i_1;r_10),r_1 \\Pne x,')
  )
);

// From cur: try add r1 Pne r2 via the soft rule with available atoms
// i1 Ps i2, r2 Ps r20, IsCpo(i2;r20), Rcpo(i2;r20) ~ r2 Pne i1
{
  const A = split(cur);
  A.push('r_2 \\Pne i_1');
  console.log('cur add r2 Pne i1', hop(cur, join(A)));
}
{
  const A = split(cur);
  A.push('r_1 \\Pne i_1');
  console.log('cur add r1 Pne i1', hop(cur, join(A)));
}
{
  // Need r1 as the r in pattern: r1 Ps r10, ??? Ps i1 related
  // We have IsCpo(i1;r10), Rcpo(i1;r10). Need i Ps i1 and r1 Ps r10.
  // Do we have something Ps i1? No. Soft drop IsCpo(i2) etc.
  const A = split(cur);
  A.push('r_1 \\Pne r_2');
  console.log('cur add r1 Pne r2', hop(cur, join(A)));
}

// Expand: get i1 Pu from Rcpo+IsCpo soft, then use other rules
console.log(
  'Is+Rcpo soft to Pu (ctx)',
  hop(
    fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),i_1 \\Ps i_2,'),
    fp(',i_1 \\Pu,r_10 \\Pu,i_1 \\Ps i_2,')
  )
);

// Check which thm number line 630 is — available under just(83)?
console.log(
  'bare soft630',
  hop(
    fp(',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),'),
    fp(',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,')
  )
);
console.log(
  'bare soft630 to only Pne',
  hop(
    fp(',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),'),
    fp(',r \\Pne i,')
  )
);
