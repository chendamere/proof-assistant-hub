import { just, hypFor, fingerprint as fp, ensure, Hyp } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

function split(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let d = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') d++;
    if (c === '}' || c === ')') d--;
    if (c === ',' && d === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

function bub(L: string, R: string, hyp: Hyp | null, max = 6000): string[] | null {
  if (fp(L) === fp(R)) return [];
  if (just(T, L, R, hyp)) return [];
  type N = { st: string[]; parent: N | null };
  const start = split(L);
  const goal = kk(join(split(R)));
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([kk(join(start))]);
  let exp = 0;
  while (open.length && exp < max) {
    const n = open.shift()!;
    exp++;
    if (kk(join(n.st)) === goal) {
      const path: string[] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(join(p.st));
      return path.slice(1, -1);
    }
    for (let i = 0; i + 1 < n.st.length; i++) {
      const s = n.st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      const k = kk(join(s));
      if (seen.has(k)) continue;
      if (!just(T, join(n.st), join(s), hyp)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
    // Cpo,rOn block
    for (let i = 0; i + 1 < n.st.length; i++) {
      const m = n.st[i]!.match(/^Cpo\((.+)\)$/);
      if (!m || kk(n.st[i + 1]!) !== kk(`${m[1]} \\On`)) continue;
      for (const dir of [-1, 1] as const) {
        const s = n.st.slice();
        const b = s.splice(i, 2);
        const pos = i + (dir < 0 ? -1 : 1);
        if (pos < 0 || pos > s.length) continue;
        s.splice(pos, 0, ...b);
        const k = kk(join(s));
        if (seen.has(k)) continue;
        if (!just(T, join(n.st), join(s), hyp)) continue;
        seen.add(k);
        open.push({ st: s, parent: n });
      }
    }
  }
  return null;
}

const waypoints = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
  // nsiin-ready
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  // hyp
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  // fold ready
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
];

const full: string[] = [waypoints[0]!];
for (let i = 0; i < waypoints.length - 1; i++) {
  const L = full[full.length - 1]!;
  const R = waypoints[i + 1]!;
  if (fp(L) === fp(R)) continue;
  if (just(T, L, R, hyp)) {
    console.log('direct', i, just(T, L, R, hyp));
    full.push(R);
    continue;
  }
  const m = bub(L, R, hyp);
  if (!m) {
    console.log('NO', i);
    console.log(' L', fp(L));
    console.log(' R', fp(R));
    full.push(R);
    continue;
  }
  console.log('bub', i, 'mids', m.length);
  for (const x of m) full.push(x);
  full.push(R);
}

let f = 0;
for (let i = 0; i < full.length - 1; i++) {
  if (!just(T, full[i]!, full[i + 1]!, hyp)) {
    f++;
    console.log('FAIL', i, fp(full[i]!), '=>', fp(full[i + 1]!));
  }
}
console.log(f === 0 ? 'THEN OK n=' + full.length : 'fails=' + f);
if (f === 0) {
  for (const s of full) console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
}
