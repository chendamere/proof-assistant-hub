import { stepsFor, fingerprint as fp } from './ch27-lab';

function split(expr: string) {
  const s = expr.startsWith(',') ? expr : ',' + expr;
  const items: string[] = [];
  let d = 0,
    st = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') d--;
    else if (s[i] === ',' && d === 0) {
      const p = s.slice(st, i).trim();
      if (p) items.push(p);
      st = i + 1;
    }
  }
  const t = s.slice(st).trim();
  if (t) items.push(t);
  return items;
}
function kk(x: string) {
  return x.replace(/\s+/g, '');
}
function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>(),
    ta = new Map<string, string>(),
    tb = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    ta.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tb.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(ta.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tb.get(k)!);
  return { drop, add };
}

const s = stepsFor(83, 'flat');
const fails = [0, 1, 2, 3, 4, 5, 19, 20, 21, 22, 46, 47];
for (const i of fails) {
  const d = msDiff(split(s[i]!), split(s[i + 1]!));
  console.log('====', i + '->' + (i + 1), 'drop', d.drop.length, 'add', d.add.length);
  if (d.drop.length) console.log('  DROP', d.drop.map((x) => kk(x)).join(' | '));
  if (d.add.length) console.log('  ADD', d.add.map((x) => kk(x)).join(' | '));
  if (!d.drop.length && !d.add.length) console.log('  REORDER only lenL', split(s[i]!).length, 'lenR', split(s[i + 1]!).length);
}
