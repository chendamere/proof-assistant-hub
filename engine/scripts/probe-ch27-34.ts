/**
 * Mid-path search for Rcpo thm 34 failing hops.
 */
import { just, stepsFor, hypFor, fingerprint, ensure, Hyp } from './ch27-lab';

const THM = 34;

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
const fp = (x: string) => fingerprint(x).replace(/\s+/g, '');

function searchMids(A: string, B: string, hyp: Hyp, opts: { maxExp?: number; ms?: number } = {}): string[] | null {
  const a = splitItems(A);
  const b = splitItems(B);
  const goalKey = fp(joinItems(b));
  const maxExp = opts.maxExp ?? 8000;
  type N = { st: string[]; g: number; parent: N | null };
  const open: N[] = [{ st: a, g: 0, parent: null }];
  const seen = new Set<string>([fp(joinItems(a))]);
  const memo = new Map<string, boolean>();
  const edgeOk = (x: string[], y: string[]) => {
    const k = fp(joinItems(x)) + '=>' + fp(joinItems(y));
    let r = memo.get(k);
    if (r === undefined) {
      r = !!just(THM, joinItems(x), joinItems(y), hyp);
      memo.set(k, r);
    }
    return r;
  };
  let exp = 0;
  const deadline = Date.now() + (opts.ms ?? 20000);
  while (open.length && exp < maxExp && Date.now() < deadline) {
    const n = open.shift()!;
    const key = fp(joinItems(n.st));
    if (key === goalKey) {
      const path: string[][] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(p.st);
      return path.map(joinItems);
    }
    exp++;
    const push = (st: string[]) => {
      const k = fp(joinItems(st));
      if (seen.has(k)) return;
      if (!edgeOk(n.st, st)) return;
      seen.add(k);
      open.push({ st, g: n.g + 1, parent: n });
    };
    const st = n.st;
    for (let i = 0; i + 1 < st.length; i++) {
      if (fp(st[i]!) === fp(st[i + 1]!)) continue;
      const s = st.slice();
      [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
      push(s);
    }
    // nsiin rewrite In Ps i, i On <-> i On, In Pn i (and reverse)
    for (let i = 0; i + 1 < st.length; i++) {
      const x = st[i]!;
      const y = st[i + 1]!;
      if (/^\\In \\Ps (.+)$/.test(x) && y === (x.match(/^\\In \\Ps (.+)$/)![1] + ' \\On').replace(/^(.+) \\On$/, (_, v) => v + ' \\On')) {
        // handled below more carefully
      }
      const mPs = x.match(/^\\In \\Ps (.+)$/);
      if (mPs && y === `${mPs[1]} \\On`) {
        const s = st.slice();
        s[i] = `${mPs[1]} \\On`;
        s[i + 1] = `\\In \\Pn ${mPs[1]}`;
        push(s);
      }
      const mPn = y.match(/^\\In \\Pn (.+)$/);
      if (mPn && x === `${mPn[1]} \\On`) {
        const s = st.slice();
        s[i] = `\\In \\Ps ${mPn[1]}`;
        s[i + 1] = `${mPn[1]} \\On`;
        push(s);
      }
    }
    // unfold/fold rcpo-25: i nPu, Rcpo <-> i nPu, Cpo, r On, i On, Rcpo (when contiguous)
    for (let i = 0; i + 1 < st.length; i++) {
      if (st[i] === 'i \\nPu' && st[i + 1] === 'Rcpo(i;r)') {
        const s = st.slice();
        s.splice(i + 1, 0, 'Cpo(r)', 'r \\On', 'i \\On');
        push(s);
      }
    }
    for (let i = 0; i + 4 < st.length; i++) {
      if (
        st[i] === 'i \\nPu' &&
        st[i + 1] === 'Cpo(r)' &&
        st[i + 2] === 'r \\On' &&
        st[i + 3] === 'i \\On' &&
        st[i + 4] === 'Rcpo(i;r)'
      ) {
        const s = st.slice();
        s.splice(i + 1, 3);
        push(s);
      }
    }
    // drop/add Rcpo when i Pu (thm-Rcpo-null style): i Pu, Rcpo <-> i Pu
    for (let i = 0; i + 1 < st.length; i++) {
      if (st[i] === 'i \\Pu' && st[i + 1] === 'Rcpo(i;r)') {
        const s = st.slice();
        s.splice(i + 1, 1);
        push(s);
      }
    }
    for (let i = 0; i < st.length; i++) {
      if (st[i] === 'i \\Pu') {
        const s = st.slice();
        s.splice(i + 1, 0, 'Rcpo(i;r)');
        push(s);
      }
    }
    // dup j nPs r (seen in official then)
    for (let i = 0; i < st.length; i++) {
      if (st[i] === 'j \\nPs r') {
        const s = st.slice();
        s.splice(i, 0, 'j \\nPs r');
        push(s);
        const s2 = st.slice();
        s2.splice(i + 1, 0, 'j \\nPs r');
        push(s2);
      }
    }
    // drop one of duplicate j nPs r
    const idxs = st.map((x, i) => (x === 'j \\nPs r' ? i : -1)).filter((i) => i >= 0);
    if (idxs.length >= 2) {
      for (const i of idxs) {
        const s = st.slice();
        s.splice(i, 1);
        push(s);
      }
    }
  }
  console.log('  search exhausted exp=', exp, 'seen=', seen.size);
  return null;
}

function runPart(part: 'base' | 'then') {
  const steps = stepsFor(THM, part);
  const hyp = part === 'then' ? hypFor(THM) : null;
  console.log('\n====', part, 'n=', steps.length);
  for (let i = 0; i < steps.length - 1; i++) {
    const j = just(THM, steps[i]!, steps[i + 1]!, hyp);
    if (j) continue;
    console.log('FAIL', i + '->' + (i + 1));
    console.log(' L', fingerprint(steps[i]!));
    console.log(' R', fingerprint(steps[i + 1]!));
    const path = searchMids(steps[i]!, steps[i + 1]!, hyp, { ms: 25000, maxExp: 12000 });
    if (!path) {
      console.log('  NO PATH');
      continue;
    }
    console.log('  PATH len', path.length);
    path.forEach((s, k) => console.log('  ', k, fingerprint(s)));
  }
}

runPart('base');
runPart('then');
