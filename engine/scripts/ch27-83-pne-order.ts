import { just, fingerprint as fp, ensure } from './ch27-lab';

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

const need = [
  'i_1 \\Ps i_2',
  'r_2 \\Ps r_20',
  'IsCpo(i_2;r_20)',
  'Rcpo(i_2;r_20)',
];

function tryAdd(items: string[], pne = 'r_2 \\Pne i_1') {
  return hop(fp(join(items)), fp(join([...items, pne])));
}

console.log('canonical', tryAdd(need));

// all permutations of order
function perms<T>(arr: T[]): T[][] {
  if (arr.length <= 1) return [arr];
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i++) {
    for (const p of perms([...arr.slice(0, i), ...arr.slice(i + 1)])) {
      out.push([arr[i]!, ...p]);
    }
  }
  return out;
}
let ok = 0,
  bad = 0;
for (const p of perms(need)) {
  if (tryAdd(p)) ok++;
  else bad++;
}
console.log('perm ok/bad', ok, bad);

// with one extra
for (const ex of [
  'IsCpo(i_1;r_10)',
  'Rcpo(i_1;r_10)',
  'j_1 \\Ps j_2',
  'r_10 \\nPc r_20',
  'r_1 \\Ps r_10',
  'IsCpo(j_2;r_20)',
]) {
  console.log('extra', ex, tryAdd([...need, ex]));
}

// Insert Pne in middle vs end
console.log(
  'Pne after IsCpo',
  hop(
    fp(join(need)),
    fp(join(['i_1 \\Ps i_2', 'r_2 \\Ps r_20', 'IsCpo(i_2;r_20)', 'r_2 \\Pne i_1', 'Rcpo(i_2;r_20)']))
  )
);
console.log(
  'Pne between Ps',
  hop(
    fp(join(need)),
    fp(join(['i_1 \\Ps i_2', 'r_2 \\Ps r_20', 'r_2 \\Pne i_1', 'IsCpo(i_2;r_20)', 'Rcpo(i_2;r_20)']))
  )
);

// Goal path: get r1 Pne r2
// Using two applications: r1 Pne i1 and ??? 
// Or: i1 Ps i2, r1 Ps r10, IsCpo(i2;r10), Rcpo(i2;r10) — need Rcpo(i2;r10)
// Can we soft-add Rcpo(i2;r10) or convert?

console.log(
  'need Rcpo(i2;r10) from IsCpo?',
  hop(fp(',IsCpo(i_2;r_10),'), fp(',IsCpo(i_2;r_10),Rcpo(i_2;r_10),'))
);

// After getting r2 Pne i1, can we get to r1 Pne r2?
console.log(
  'r2 Pne i1 -> r1 Pne r2 somehow',
  hop(fp(',r_2 \\Pne i_1,'), fp(',r_1 \\Pne r_2,'))
);

// With Ps chains: r1 Ps r10, r10 nPc r20, r2 Ps r20 — transfer?
console.log(
  'with nPc bridge + Pne',
  hop(
    fp(',r_2 \\Pne i_1,r_1 \\Ps r_10,r_10 \\nPc r_20,r_2 \\Ps r_20,i_1 \\Ps i_2,'),
    fp(',r_1 \\Pne r_2,r_1 \\Ps r_10,r_10 \\nPc r_20,r_2 \\Ps r_20,i_1 \\Ps i_2,')
  )
);
