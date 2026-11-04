import { stepsFor, fingerprint as fp, just } from './ch27-lab';
function ensure(s: string) {
  let t = s.trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function split(expr: string) {
  const s = ensure(expr);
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

const s = stepsFor(82, 'flat').map(fp);
console.log('82 n', s.length);
console.log('0', s[0]);
console.log('1', s[1]!.slice(0, 200));
const d = msDiff(split(s[0]!), split(s[1]!));
console.log('0->1 drop', d.drop.map(kk), 'add', d.add.map(kk).slice(0, 20), 'nadd', d.add.length);
console.log('just', just(82, s[0]!, s[1]!));

// Find first step that ADDS an IsCpo
for (let i = 0; i < Math.min(40, s.length - 1); i++) {
  const dd = msDiff(split(s[i]!), split(s[i + 1]!));
  const addsIs = dd.add.filter((x) => x.startsWith('IsCpo'));
  if (addsIs.length) {
    console.log(
      'first IsCpo add at',
      i,
      'via',
      just(82, s[i]!, s[i + 1]!),
      'add',
      addsIs.map(kk),
      'drop',
      dd.drop.map(kk)
    );
    console.log('  L', s[i]!.slice(0, 180));
    console.log('  R', s[i + 1]!.slice(0, 180));
    break;
  }
}
