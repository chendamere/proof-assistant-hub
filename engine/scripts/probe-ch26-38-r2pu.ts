import { just, ensure } from './ch26-lab';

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

const L =
  ',r_1 \\Pne r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,Cpo(r_2),r_1 \\Pne r_2,';

// Try add r2 Pu next to r20 Pu (dup)
{
  const a = split(L);
  const i = a.findIndex((x) => kk(x) === 'r_20\\Pu');
  a.splice(i + 1, 0, 'r_2 \\Pu');
  console.log('add r2 Pu after r20', hop(L, join(a)));
  a.splice(i, 0, 'r_2 \\Pu'); // before
}
{
  const a = split(L);
  const i = a.findIndex((x) => kk(x) === 'r_20\\Pu');
  a.splice(i, 0, 'r_2 \\Pu');
  console.log('add r2 Pu before r20', hop(L, join(a)));
}
// Dup r20 then null-62 style? 
{
  const a = split(L);
  const i = a.findIndex((x) => kk(x) === 'r_20\\Pu');
  a.splice(i + 1, 0, 'r_20 \\Pu');
  console.log('dup r20', hop(L, join(a)));
}
// create-copy along Pc: r2 Pc r20, r20 Pu => r2 Pu?
{
  const a = split(L);
  const i = a.findIndex((x) => kk(x) === 'r_2\\Pcr_20');
  a.splice(i + 1, 0, 'r_2 \\Pu');
  console.log('add r2 Pu after Pc', hop(L, join(a)));
}
// ops-rel-5 style with Pc?
console.log(
  'ops5 pc',
  hop(
    ',r_2 \\Pc r_20,r_20 \\Pu,',
    ',r_2 \\Pu,r_2 \\Pc r_20,',
  ),
);
console.log(
  'min 196 need both pu',
  hop(',r_2 \\Pu,r_20 \\Pu,r_2 \\Pc r_20,', ',r_2 \\Pu,r_20 \\Pu,r_2 \\Ps r_20,'),
);
console.log(
  '196 only r20 pu',
  hop(',r_20 \\Pu,r_2 \\Pc r_20,', ',r_20 \\Pu,r_2 \\Ps r_20,'),
);

// Transfer Cpo with Pc adjacent?
console.log(
  'f5-like Pc',
  hop(',r_2 \\Pc r_20,Cpo(r_2),', ',r_2 \\Pc r_20,Cpo(r_20),'),
);
console.log(
  'f5 Pc with pus',
  hop(',r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_2),', ',r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_20),'),
);

// Via ~ Od path? 
// Or: use r1 Pne r2 with Pe to get r2 Pu from r1 Pu (null-62 reverse)?
console.log(
  'null62 rev',
  hop(',r_1 \\Pu,r_1 \\Pe r_2,', ',r_1 \\Pu,r_2 \\Pu,'),
);
{
  // add Pe then convert
  const a = split(L);
  const i = a.findIndex((x) => kk(x) === 'r_1\\Pu');
  a.splice(i + 1, 0, 'r_1 \\Pe r_2');
  const mid = join(a);
  console.log('add Pe', hop(L, mid));
}
