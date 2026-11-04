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
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

function testIsNpc(extras: string[]) {
  const items = ['IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', ...extras];
  const a = fp(join(items));
  const B = ['i_1 \\nPc r_20', 'IsCpo(i_1;r_20)', ...extras];
  return hop(a, join(B)) ? 'OK' : 'null';
}
function testPsIs(extras: string[]) {
  const items = ['i_1 \\Ps i_2', 'IsCpo(i_1;r_20)', ...extras];
  const a = fp(join(items));
  const B = ['IsCpo(i_1;r_20)', 'i_1 \\Ps i_2', ...extras];
  return hop(a, join(B)) ? 'OK' : 'null';
}

const candidates = [
  'i_1 \\nPc r_10',
  'r_10 \\Pu',
  'i_2 \\nPc r_10',
  'IsCpo(i_2;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(j_2;r_10)',
  'IsCpo(j_1;r_20)',
  'r_10 \\nPc r_20',
  'j_1 \\Ps j_2',
  'r_1 \\Ps r_10',
  'r_2 \\Ps r_20',
  'Rcpo(i_1;r_10)',
  'Rcpo(j_1;r_10)',
  'Rcpo(i_2;r_20)',
  'Rcpo(j_2;r_20)',
  'i_1 \\Ps i_2',
];

console.log('bare is-npc', testIsNpc([]));
console.log('bare Ps-Is', testPsIs([]));

for (const c of candidates) {
  const r1 = testIsNpc([c]);
  const r2 = testPsIs([c]);
  if (r1 !== 'OK' || r2 !== 'OK') console.log('BLOCKS:', c, 'is-npc=' + r1, 'Ps-Is=' + r2);
  else console.log('ok:', c);
}

// pairs that might interact
console.log('\\n--- pairs with i1 nPc r10 ---');
for (const c of candidates) {
  if (c === 'i_1 \\nPc r_10') continue;
  const r = testIsNpc(['i_1 \\nPc r_10', c]);
  if (r !== 'OK') console.log('pair block', c, r);
}

console.log('\\n--- unfolded i1 r10 ---');
console.log(testIsNpc(['i_1 \\nPc r_10', 'r_10 \\Pu']));
console.log(testPsIs(['i_1 \\nPc r_10', 'r_10 \\Pu']));

console.log('\\n--- with IsCpo(i2) ---');
console.log('is-npc', testIsNpc(['IsCpo(i_2;r_10)']));
console.log('Ps-Is', testPsIs(['IsCpo(i_2;r_10)']));

console.log('\\n--- with unfolded i2 ---');
console.log('is-npc', testIsNpc(['i_2 \\nPc r_10', 'r_10 \\Pu']));
console.log('Ps-Is', testPsIs(['i_2 \\nPc r_10', 'r_10 \\Pu']));

// Does soft4 care about DUPLICATE r10 Pu?
console.log('\\n--- two Pu ---');
console.log(testIsNpc(['r_10 \\Pu', 'r_10 \\Pu']));
console.log(testPsIs(['r_10 \\Pu', 'r_10 \\Pu']));

// What about IsCpo(i1;r10) present?
console.log('\\n--- IsCpo(i1;r10) ---');
console.log(testIsNpc(['IsCpo(i_1;r_10)']));
console.log(testPsIs(['IsCpo(i_1;r_10)']));
