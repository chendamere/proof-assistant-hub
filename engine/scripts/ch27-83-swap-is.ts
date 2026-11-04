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

console.log(
  'swap alone',
  hop(fp(',IsCpo(i_2;r_10),IsCpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),IsCpo(i_2;r_10),'))
);

const { cur } = JSON.parse(
  fs.readFileSync('engine/scripts/ch27-83-with-pne.json', 'utf8')
) as { cur: string };
console.log('cur', split(cur).join(' | '));
const A = split(cur);
const a = A.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
const b = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
console.log('pos', a, b);
// They're not adjacent in cur - finish script must have moved them
// Check after bubbling in finish - the error said order IsCpo(i2), IsCpo(i1) adjacent

// From with-pne cur: IsCpo(i2;r10) at 0, IsCpo(i1;r10) at 2 with r1 Ps between
console.log(
  'swap across Ps?',
  hop(
    fp(',IsCpo(i_2;r_10),r_1 \\Ps r_10,IsCpo(i_1;r_10),'),
    fp(',IsCpo(i_1;r_10),r_1 \\Ps r_10,IsCpo(i_2;r_10),')
  )
);

// Move is1 left past Ps then past is2
let c = cur;
function trySwap(i: number) {
  const X = split(c);
  const Y = X.slice();
  [Y[i], Y[i + 1]] = [Y[i + 1]!, Y[i]!];
  return hop(c, join(Y)) ? fp(join(Y)) : null;
}
// Bring is1 to position 0
for (let g = 0; g < 20; g++) {
  const X = split(c);
  const i1 = X.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const i2 = X.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  console.log(`g=${g} i2@${i2} i1@${i1}`);
  if (i1 + 1 === i2 || (i1 < i2 && i1 + 1 === i2)) break;
  if (i1 === 0 && i2 === 1) break;
  if (i1 > 0) {
    const n = trySwap(i1 - 1);
    console.log('  left past', X[i1 - 1], n ? 'ok' : 'null');
    if (!n) break;
    c = n;
  } else break;
}
{
  const X = split(c);
  const i1 = X.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_10)'));
  const i2 = X.findIndex((x) => kk(x) === kk('IsCpo(i_2;r_10)'));
  console.log('after', i1, i2, X.slice(0, 5));
  if (i1 + 1 === i2) {
    const Y = X.slice();
    Y[i2!] = 'i_2 \\nPc r_10';
    console.log('rev5', hop(c, join(Y)));
  }
}
