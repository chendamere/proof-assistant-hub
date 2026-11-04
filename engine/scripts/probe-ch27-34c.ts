import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

function split(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.slice(1, -1);
  const out: string[] = [];
  let depth = 0,
    buf = '';
  for (const c of inner) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (buf.trim()) out.push(buf.trim());
      buf = '';
    } else buf += c;
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}

then.forEach((s, i) => console.log(i, fingerprint(s)));

function bubbleToward(from: string, to: string, label: string) {
  const goal = fingerprint(to);
  let cur = split(from);
  const path = [join(cur)];
  const goalItems = split(to);
  // greedy: find an item out of place and swap adjacent toward goal position
  for (let step = 0; step < 40; step++) {
    if (fingerprint(join(cur)) === goal) {
      console.log(label, 'OK steps', path.length);
      checkPath(34, path.map(ensure), true, hyp);
      return path;
    }
    let moved = false;
    // try all adjacent swaps, pick one that matches a goal adjacency or reduces kendall
    type Cand = { st: string[]; score: number };
    const cands: Cand[] = [];
    for (let i = 0; i + 1 < cur.length; i++) {
      const n = cur.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      if (!just(34, join(cur), join(n), hyp)) continue;
      // score: number of positions matching goal multiset order (LIS-ish)
      const gpos = new Map<string, number[]>();
      goalItems.forEach((g, gi) => {
        const k = fingerprint(g);
        if (!gpos.has(k)) gpos.set(k, []);
        gpos.get(k)!.push(gi);
      });
      const used = new Map<string, number>();
      let inv = 0;
      const seq: number[] = [];
      n.forEach((x) => {
        const k = fingerprint(x);
        const u = used.get(k) ?? 0;
        const list = gpos.get(k);
        if (list && u < list.length) {
          seq.push(list[u]!);
          used.set(k, u + 1);
        }
      });
      for (let a = 0; a < seq.length; a++) for (let b = a + 1; b < seq.length; b++) if (seq[a]! > seq[b]!) inv++;
      const lenDiff = Math.abs(n.length - goalItems.length);
      cands.push({ st: n, score: inv + 10 * lenDiff });
    }
    // also try nsiin if applicable
    for (let i = 0; i + 1 < cur.length; i++) {
      const m = cur[i]!.match(/^\\In \\Ps (.+)$/);
      if (m && cur[i + 1] === `${m[1]} \\On`) {
        const n = cur.slice();
        n[i] = `${m[1]} \\On`;
        n[i + 1] = `\\In \\Pn ${m[1]}`;
        if (just(34, join(cur), join(n), hyp)) {
          const lenDiff = Math.abs(n.length - goalItems.length);
          cands.push({ st: n, score: lenDiff }); // prefer
        }
      }
      const m2 = cur[i + 1]!.match(/^\\In \\Pn (.+)$/);
      if (m2 && cur[i] === `${m2[1]} \\On`) {
        const n = cur.slice();
        n[i] = `\\In \\Ps ${m2[1]}`;
        n[i + 1] = `${m2[1]} \\On`;
        if (just(34, join(cur), join(n), hyp)) {
          cands.push({ st: n, score: Math.abs(n.length - goalItems.length) });
        }
      }
    }
    // dup/drop j nPs r
    const jidx = cur.map((x, i) => (x === 'j \\nPs r' ? i : -1)).filter((i) => i >= 0);
    if (jidx.length === 1 && goalItems.filter((x) => x === 'j \\nPs r').length === 2) {
      for (const pos of [jidx[0]!, jidx[0]! + 1]) {
        const n = cur.slice();
        n.splice(pos, 0, 'j \\nPs r');
        if (just(34, join(cur), join(n), hyp)) cands.push({ st: n, score: Math.abs(n.length - goalItems.length) });
      }
    }
    if (jidx.length === 2 && goalItems.filter((x) => x === 'j \\nPs r').length === 1) {
      for (const pos of jidx) {
        const n = cur.slice();
        n.splice(pos, 1);
        if (just(34, join(cur), join(n), hyp)) cands.push({ st: n, score: Math.abs(n.length - goalItems.length) });
      }
    }
    if (!cands.length) {
      console.log(label, 'STUCK at', fingerprint(join(cur)));
      return null;
    }
    cands.sort((a, b) => a.score - b.score);
    cur = cands[0]!.st;
    path.push(join(cur));
    moved = true;
    if (!moved) break;
  }
  console.log(label, 'FAIL final', fingerprint(join(cur)));
  return null;
}

const fails = [0, 2, 6, 8, 10, 12, 15];
for (const i of fails) {
  console.log('\n===', i + '->' + (i + 1));
  bubbleToward(then[i]!, then[i + 1]!, `${i}->${i + 1}`);
}
