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

const L =
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),';
const a = split(L);
console.log('items', a.map((x, i) => i + ':' + x).join(' | '));
for (let i = 0; i + 1 < a.length; i++) {
  const s = a.slice();
  [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
  const j = just(THM, join(a), join(s), hyp);
  console.log(`${i}: ${a[i]} ↔ ${a[i + 1]} => ${j ?? 'FAIL'}`);
}

// Also try BFS but only track depth and count legal edges, short timeout
type N = { st: string[]; d: number };
const start = a;
const open: N[] = [{ st: start, d: 0 }];
const seen = new Set([join(start).replace(/\s+/g, '')]);
let exp = 0;
let maxd = 0;
const t0 = Date.now();
const goal =
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';
const goalK = join(split(goal)).replace(/\s+/g, '');
while (open.length && exp < 3000 && Date.now() - t0 < 15000) {
  const n = open.shift()!;
  exp++;
  maxd = Math.max(maxd, n.d);
  if (join(n.st).replace(/\s+/g, '') === goalK) {
    console.log('FOUND depth', n.d, 'exp', exp);
    break;
  }
  for (let i = 0; i + 1 < n.st.length; i++) {
    const s = n.st.slice();
    [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
    const k = join(s).replace(/\s+/g, '');
    if (seen.has(k)) continue;
    if (!just(THM, join(n.st), join(s), hyp)) continue;
    seen.add(k);
    open.push({ st: s, d: n.d + 1 });
  }
}
console.log('bfs exp', exp, 'seen', seen.size, 'maxd', maxd, 'open', open.length);
