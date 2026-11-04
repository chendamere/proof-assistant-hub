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

const stuck = [
  'i_1 \\nPc r_10',
  'r_10 \\Pu',
  'i_2 \\nPc r_10',
  'r_10 \\Pu',
  'IsCpo(j_1;r_10)',
  'IsCpo(j_2;r_10)',
  'i_1 \\Ps i_2',
  'IsCpo(i_1;r_20)',
  'i_1 \\nPc r_20',
  'IsCpo(j_1;r_20)',
  'r_10 \\nPc r_20',
  'j_1 \\Ps j_2',
  'r_1 \\Ps r_10',
  'r_2 \\Ps r_20',
  'Rcpo(i_1;r_10)',
  'Rcpo(j_1;r_10)',
  'Rcpo(i_2;r_20)',
  'Rcpo(j_2;r_20)',
];

function trySwap(items: string[], kind: 'is-npc' | 'Ps-is') {
  const a = fp(join(items));
  const iIs = items.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
  const iNpc = items.findIndex((x) => kk(x) === kk('i_1 \\nPc r_20'));
  const iPs = items.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
  const B = items.slice();
  if (kind === 'is-npc') {
    if (Math.abs(iIs - iNpc) !== 1) return 'bad';
    [B[iIs], B[iNpc]] = [B[iNpc]!, B[iIs]!];
  } else {
    if (Math.abs(iPs - iIs) !== 1) return 'bad';
    [B[iPs], B[iIs]] = [B[iIs]!, B[iPs]!];
  }
  return just(83, a, join(B)) ? 'OK' : 'null';
}

console.log('full is-npc', trySwap(stuck, 'is-npc'));
console.log('full Ps-is', trySwap(stuck, 'Ps-is'));

// Keep core + each subset: remove one at a time until OK
let cur = stuck.slice();
console.log('\\n--- remove one ---');
for (let i = 0; i < stuck.length; i++) {
  if (['IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', 'i_1 \\Ps i_2'].some((x) => kk(x) === kk(stuck[i]!)))
    continue;
  const sub = stuck.filter((_, j) => j !== i);
  // restore adjacency for Ps|Is|nPc
  const core = ['i_1 \\Ps i_2', 'IsCpo(i_1;r_20)', 'i_1 \\nPc r_20'];
  const extras = sub.filter((x) => !core.some((c) => kk(c) === kk(x)));
  const items = [...extras.slice(0, 4), ...core, ...extras.slice(4)];
  const r1 = trySwap(items, 'is-npc');
  const r2 = trySwap(items, 'Ps-is');
  if (r1 === 'OK' || r2 === 'OK') console.log('remove', stuck[i], 'is-npc', r1, 'Ps-is', r2);
}

// Greedy: start from full, remove until both OK
console.log('\\n--- greedy shrink ---');
cur = stuck.slice();
for (let pass = 0; pass < 20; pass++) {
  if (trySwap(cur, 'is-npc') === 'OK' && trySwap(cur, 'Ps-is') === 'OK') {
    console.log('both OK with', cur.length, 'items');
    break;
  }
  let removed = false;
  for (let i = 0; i < cur.length; i++) {
    if (['IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', 'i_1 \\Ps i_2'].some((x) => kk(x) === kk(cur[i]!)))
      continue;
    const sub = cur.filter((_, j) => j !== i);
    const core = ['i_1 \\Ps i_2', 'IsCpo(i_1;r_20)', 'i_1 \\nPc r_20'];
    const extras = sub.filter((x) => !core.some((c) => kk(c) === kk(x)));
    const items = [...core, ...extras];
    if (trySwap(items, 'is-npc') === 'OK' || trySwap(items, 'Ps-is') === 'OK') {
      console.log('removed', cur[i], '-> is-npc', trySwap(items, 'is-npc'), 'Ps-is', trySwap(items, 'Ps-is'));
      cur = items;
      removed = true;
      break;
    }
  }
  if (!removed) {
    console.log('stuck cannot shrink; is-npc', trySwap(cur, 'is-npc'), 'Ps-is', trySwap(cur, 'Ps-is'));
    console.log('remaining extras', cur.filter((x) => !['IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', 'i_1 \\Ps i_2'].some((c) => kk(c) === kk(x))));
    break;
  }
}

// Try: only remove DUPLICATE r10 Pu
{
  const items = stuck.filter((x, i, a) => !(kk(x) === kk('r_10 \\Pu') && a.findIndex((y) => kk(y) === kk(x)) !== i));
  console.log('\\nundup Pu', items.length, trySwap(items, 'is-npc'), trySwap(items, 'Ps-is'));
}

// Fold i2 back then test
{
  const items = [
    'i_1 \\nPc r_10',
    'r_10 \\Pu',
    'IsCpo(i_2;r_10)',
    'IsCpo(j_1;r_10)',
    'IsCpo(j_2;r_10)',
    'i_1 \\Ps i_2',
    'IsCpo(i_1;r_20)',
    'i_1 \\nPc r_20',
    'IsCpo(j_1;r_20)',
    'r_10 \\nPc r_20',
    'j_1 \\Ps j_2',
    'r_1 \\Ps r_10',
    'r_2 \\Ps r_20',
    'Rcpo(i_1;r_10)',
    'Rcpo(j_1;r_10)',
    'Rcpo(i_2;r_20)',
    'Rcpo(j_2;r_20)',
  ];
  console.log('folded i2', trySwap(items, 'is-npc'), trySwap(items, 'Ps-is'));
}

// Also: bubble Ps left strategy from probe-job3 ending — try 111 with Is|nPc|Ps
console.log('\\n111 variants');
const frag = fp(',IsCpo(i_1;r_20),i_1 \\nPc r_20,i_1 \\Ps i_2,');
console.log(
  'Is nPc Ps -> Is nPc2 Ps',
  just(83, frag, fp(',IsCpo(i_1;r_20),i_2 \\nPc r_20,i_1 \\Ps i_2,'))
);
console.log(
  'swap to Ps nPc first',
  just(83, frag, fp(',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,'))
);
console.log(
  'then 111',
  just(
    83,
    fp(',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,'),
    fp(',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_2 \\nPc r_20,')
  )
);
