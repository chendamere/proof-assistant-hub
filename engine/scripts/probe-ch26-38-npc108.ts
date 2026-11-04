import { just, hypFor, ensure, stepsFor } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};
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
  return a.findIndex((x) => kk(x) === kk(tok));
}

console.log('108', hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\nPc r_2,'));
console.log('108 keep pc', hop(',r_1 \\Pc r_10,r_10 \\nPc r_2,', ',r_1 \\Pc r_10,r_1 \\nPc r_2,'));

// Path for r2 nPc r10 -> r2 nPc r1:
// Need r1 Pc r10, and somehow reverse chain?
// Reverse of 108: i nPc m, i Pc j => j nPc m?
console.log('108rev', hop(',r_1 \\Pc r_10,r_1 \\nPc r_2,', ',r_1 \\Pc r_10,r_10 \\nPc r_2,'));

// For r2 nPc r10 with r1 Pc r10: want r2 nPc r1
// If we had r10 Pc r1 that would be wrong direction.
// Pe-sym / Pc-sym?
console.log('pc sym', hop(',r_1 \\Pc r_10,', ',r_10 \\Pc r_1,'));

// Via 194: r2 nPc r10 => r2 nPc r10, r2 nPs r10 (have nPs already)
// Via identical?

// Looking at full L - we have r2 nPs r10 and r1 nPs r10
console.log(
  'nPs subst along?',
  hop(',r_1 \\nPs r_10,r_2 \\nPc r_10,', ',r_1 \\nPs r_10,r_2 \\nPc r_1,'),
);
console.log(
  'both nPs',
  hop(',r_1 \\nPs r_10,r_2 \\nPs r_10,r_2 \\nPc r_10,', ',r_1 \\nPs r_10,r_2 \\nPs r_10,r_2 \\nPc r_1,'),
);

// number equal 140 style substitution on nPc endpoints with Pne
console.log(
  'pne endpoint',
  hop(',r_1 \\Pne r_2,r_1 \\nPc r_10,', ',r_1 \\Pne r_2,r_2 \\nPc r_10,'),
);

// Try: convert r2 nPc r10 to r10 nPc r2 (sym?), then 108
console.log('npc sym', hop(',r_2 \\nPc r_10,', ',r_10 \\nPc r_2,'));

// id-value / Pe for connectivity-51?
import { theorems } from '../../src/data/theorems';
for (const t of theorems) {
  if (
    t.leftSide.includes('\\nPc') &&
    t.rightSide.includes('\\nPc') &&
    t.leftSide.includes('\\Pc') &&
    (t.leftSide.match(/\\nPc/g) || []).length === (t.rightSide.match(/\\nPc/g) || []).length &&
    t.leftSide.length < 80
  ) {
    const l = t.leftSide.replace(/\s+/g, '');
    const r = t.rightSide.replace(/\s+/g, '');
    // different nPc targets
    if (l !== r && !r.includes('\\Bb') && !r.includes('\\sim')) {
      console.log(t.id, t.leftSide, '=>', t.rightSide);
    }
  }
}
