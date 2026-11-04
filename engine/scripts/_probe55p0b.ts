/**
 * Build verified then-path for thm55 proof0 (no duplicate IsCpo).
 */
import { just, hypFor, fingerprint, ensure, Hyp } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0)!;
const fp = fingerprint;

function splitItems(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function joinItems(items: string[]): string {
  return ',' + items.join(',') + ',';
}

function bub(L: string, R: string, hyp: Hyp, max = 20000): string[] | null {
  const goal = fp(R).replace(/\s+/g, '');
  type N = { st: string[]; parent: N | null };
  const start = splitItems(L);
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([fp(joinItems(start)).replace(/\s+/g, '')]);
  let exp = 0;
  while (open.length && exp < max) {
    const n = open.shift()!;
    exp++;
    if (fp(joinItems(n.st)).replace(/\s+/g, '') === goal) {
      const path: string[] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(joinItems(p.st));
      return path;
    }
    for (let i = 0; i + 1 < n.st.length; i++) {
      const s = n.st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      const k = fp(joinItems(s)).replace(/\s+/g, '');
      if (seen.has(k)) continue;
      if (!just(THM, joinItems(n.st), joinItems(s), hyp)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
  }
  console.log('bub fail after', exp, 'L', fp(L), 'R', fp(R));
  return null;
}

function connect(L: string, R: string, hyp: Hyp): string[] {
  if (fp(L) === fp(R)) return [L];
  const j = just(THM, L, R, hyp);
  if (j) return [L, R];
  const b = bub(L, R, hyp);
  if (!b) throw new Error('cannot connect\n' + fp(L) + '\n' + fp(R));
  return b;
}

const waypoints = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // reorder + unfold
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // rearrange: first Cpo,r On with i nPu; In Ps before i On; IsCpo before second Cpo group
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // nsiin
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // hyp
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // reverse nsiin
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // rearrange for fold: contiguous i nPu,Cpo,r On,i On,Rcpo with In Ps,IsCpo before
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // fold
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  // final reorder
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
];

const full: string[] = [waypoints[0]!];
for (let i = 0; i < waypoints.length - 1; i++) {
  console.log(`\n-- waypoint ${i}->${i + 1}`);
  const seg = connect(full[full.length - 1]!, waypoints[i + 1]!, hyp);
  console.log(`  steps=${seg.length - 1} lastJust=${just(THM, seg[seg.length - 2]!, seg[seg.length - 1]!, hyp)}`);
  for (const s of seg.slice(1)) full.push(s);
}

console.log('\n=== FULL PATH n=' + full.length + ' ===');
let fails = 0;
for (let i = 0; i < full.length - 1; i++) {
  const j = just(THM, full[i]!, full[i + 1]!, hyp);
  if (!j) {
    fails++;
    console.log('FAIL', i, fp(full[i]!), '=>', fp(full[i + 1]!));
  }
}
console.log(fails === 0 ? 'OK' : 'fails=' + fails);
console.log('\n--- TeX fragment ---');
for (const s of full) {
  const body = fp(s).replace(/^,/, '').replace(/,$/, '');
  console.log(`\\Rq, ${body}, \\\\`);
}
