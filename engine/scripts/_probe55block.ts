/**
 * Explore legal moves treating Cpo(r),r On as a glued block.
 * Find path from after-unfold to nsiin-ready.
 */
import { just, hypFor, fingerprint, ensure, Hyp } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0);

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
const fp = fingerprint;

function neighbors(st: string[], hyp: Hyp): string[][] {
  const out: string[][] = [];
  // adjacent single swaps
  for (let i = 0; i + 1 < st.length; i++) {
    const s = st.slice();
    [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
    if (just(THM, join(st), join(s), hyp)) out.push(s);
  }
  // try moving Cpo,rOn block left/right as unit (2-swap with neighbor)
  for (let i = 0; i + 1 < st.length; i++) {
    if (!(kk(st[i]!) === 'Cpo(r)' && kk(st[i + 1]!) === 'r\\On')) continue;
    // swap block left with item at i-1
    if (i > 0) {
      const s = st.slice();
      const block = s.splice(i, 2);
      s.splice(i - 1, 0, ...block);
      if (just(THM, join(st), join(s), hyp)) out.push(s);
    }
    // swap block right with item at i+2
    if (i + 2 < st.length) {
      const s = st.slice();
      const block = s.splice(i, 2);
      s.splice(i + 1, 0, ...block);
      if (just(THM, join(st), join(s), hyp)) out.push(s);
    }
  }
  return out;
}

const L = ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),';
const goals = [
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // alt: keep statement Cpo first
  ',\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  // nsiin-ready with In Ps next to i On, IsCpo+Cpo+rOn+Rcpo for hyp, and i nPu+Cpo+rOn somewhere for fold
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // In Ps, i On adjacent at end-ish
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
];

// BFS
type N = { st: string[]; parent: N | null; via: string };
const start = split(L);
const open: N[] = [{ st: start, parent: null, via: 'start' }];
const seen = new Set([kk(join(start))]);
const goalSet = new Set(goals.map((g) => kk(join(split(g)))));
let exp = 0;
const t0 = Date.now();
let found: N | null = null;
while (open.length && exp < 8000 && Date.now() - t0 < 60000) {
  const n = open.shift()!;
  exp++;
  const key = kk(join(n.st));
  if (goalSet.has(key)) {
    found = n;
    break;
  }
  for (const s of neighbors(n.st, hyp)) {
    const k = kk(join(s));
    if (seen.has(k)) continue;
    seen.add(k);
    open.push({ st: s, parent: n, via: 'm' });
  }
}
console.log('exp', exp, 'seen', seen.size, 'found', !!found);
if (found) {
  const path: string[] = [];
  for (let p: N | null = found; p; p = p.parent) path.unshift(join(p.st));
  console.log('PATH n=', path.length);
  for (const s of path) console.log(fp(s));
}

// List all neighbors of start
console.log('\nstart neighbors:');
for (const s of neighbors(start, hyp)) console.log(' ', fp(join(s)));
