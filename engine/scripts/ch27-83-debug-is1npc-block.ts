import { just, fingerprint as fp } from './ch27-lab';

function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

function tryIsNpc(extras: string[]) {
  const items = ['IsCpo(i_1;r_10)', 'IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', ...extras];
  const a = fp(join(items));
  const B = ['IsCpo(i_1;r_10)', 'i_1 \\nPc r_20', 'IsCpo(i_1;r_20)', ...extras];
  return just(83, a, join(B)) ? 'OK' : 'null';
}

console.log('base', tryIsNpc([]));

const candidates = [
  'IsCpo(i_2;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(j_2;r_10)',
  'IsCpo(j_1;r_20)',
  'i_1 \\Ps i_2',
  'j_1 \\Ps j_2',
  'r_10 \\nPc r_20',
  'r_1 \\Ps r_10',
  'r_2 \\Ps r_20',
  'Rcpo(i_1;r_10)',
  'Rcpo(j_1;r_10)',
  'Rcpo(i_2;r_20)',
  'Rcpo(j_2;r_20)',
];

for (const c of candidates) {
  const r = tryIsNpc([c]);
  if (r !== 'OK') console.log('BLOCKS alone:', c);
  else console.log('ok:', c);
}

// all together
console.log('all', tryIsNpc(candidates));

// find minimal blocking set
function findMin(extra: string[]): string[] | null {
  if (tryIsNpc(extra) === 'OK') return null;
  for (let i = 0; i < extra.length; i++) {
    const sub = extra.filter((_, j) => j !== i);
    if (tryIsNpc(sub) === 'OK') {
      // i is necessary for the block
      continue;
    }
  }
  // shrink
  let cur = extra.slice();
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < cur.length; i++) {
      const sub = cur.filter((_, j) => j !== i);
      if (tryIsNpc(sub) !== 'OK') {
        cur = sub;
        changed = true;
        break;
      }
    }
  }
  return cur;
}
const min = findMin(candidates);
console.log('minimal blocking set', min, min && tryIsNpc(min));

// Also: WITHOUT IsCpo(i1;r10), does full block?
function tryIsNpcNoR10(extras: string[]) {
  const items = ['IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', ...extras];
  const a = fp(join(items));
  const B = ['i_1 \\nPc r_20', 'IsCpo(i_1;r_20)', ...extras];
  return just(83, a, join(B)) ? 'OK' : 'null';
}
console.log('\\nno r10 IsCpo, all extras', tryIsNpcNoR10(candidates));
const min2 = (() => {
  let cur = candidates.slice();
  if (tryIsNpcNoR10(cur) === 'OK') return [];
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < cur.length; i++) {
      const sub = cur.filter((_, j) => j !== i);
      if (tryIsNpcNoR10(sub) !== 'OK') {
        cur = sub;
        changed = true;
        break;
      }
    }
  }
  return cur;
})();
console.log('min block without IsCpo r10', min2);
