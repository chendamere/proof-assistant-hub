/**
 * Full mid-search for thm55: adjacent swaps + Cpo/rOn block moves + nsiin.
 */
import { just, hypFor, fingerprint, ensure, Hyp, stepsFor } from './ch27-lab.ts';
import fs from 'fs';

const THM = 55;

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

function isCpo(x: string) {
  return /^Cpo\(/.test(x);
}
function isOn(x: string) {
  return / \\On$/.test(x) && !/\\nOn$/.test(x);
}
function isROn(x: string) {
  return kk(x).endsWith('\\On') && !kk(x).includes('\\nOn');
}
/** Cpo(r), r On glued pair at i */
function isCpoOnPair(st: string[], i: number) {
  if (i + 1 >= st.length) return false;
  const a = st[i]!;
  const b = st[i + 1]!;
  if (!isCpo(a)) return false;
  // r On matching the Cpo arg
  const m = a.match(/^Cpo\((.+)\)$/);
  if (!m) return false;
  return kk(b) === kk(`${m[1]} \\On`);
}

function neighbors(st: string[], hyp: Hyp): string[][] {
  const out: string[][] = [];
  const tryPush = (s: string[]) => {
    if (just(THM, join(st), join(s), hyp)) out.push(s);
  };
  // adjacent swaps
  for (let i = 0; i + 1 < st.length; i++) {
    const s = st.slice();
    [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
    tryPush(s);
  }
  // Cpo,rOn block hop over one neighbor
  for (let i = 0; i + 1 < st.length; i++) {
    if (!isCpoOnPair(st, i)) continue;
    if (i > 0) {
      const s = st.slice();
      const b = s.splice(i, 2);
      s.splice(i - 1, 0, ...b);
      tryPush(s);
    }
    if (i + 2 < st.length) {
      const s = st.slice();
      const b = s.splice(i, 2);
      s.splice(i + 1, 0, ...b);
      tryPush(s);
    }
  }
  // nsiin forward: In Ps X, X On -> X On, In Pn X
  for (let i = 0; i + 1 < st.length; i++) {
    const m = st[i]!.match(/^\\In \\Ps (.+)$/);
    if (!m) continue;
    if (kk(st[i + 1]!) !== kk(`${m[1]} \\On`)) continue;
    const s = st.slice();
    s[i] = `${m[1]} \\On`;
    s[i + 1] = `\\In \\Pn ${m[1]}`;
    tryPush(s);
  }
  // nsiin reverse
  for (let i = 0; i + 1 < st.length; i++) {
    const m = st[i + 1]!.match(/^\\In \\Pn (.+)$/);
    if (!m) continue;
    if (kk(st[i]!) !== kk(`${m[1]} \\On`)) continue;
    const s = st.slice();
    s[i] = `\\In \\Ps ${m[1]}`;
    s[i + 1] = `${m[1]} \\On`;
    tryPush(s);
  }
  // unfold / fold via just already covered if contiguous pattern matches as single step from library —
  // also try explicit: i nPu, Rcpo <-> i nPu, Cpo, r On, i On, Rcpo when identifiable
  for (let i = 0; i + 1 < st.length; i++) {
    if (!/ \\nPu$/.test(st[i]!)) continue;
    const node = st[i]!.replace(/ \\nPu$/, '');
    if (kk(st[i + 1]!).startsWith('Rcpo(')) {
      // try unfold inserting Cpo(r), r On, i On before Rcpo — need to know r from Rcpo
      const rm = st[i + 1]!.match(/^Rcpo\([^;]+;(.+)\)$/);
      if (rm) {
        const s = st.slice();
        s.splice(i + 1, 0, `Cpo(${rm[1]})`, `${rm[1]} \\On`, `${node} \\On`);
        tryPush(s);
      }
    }
  }
  for (let i = 0; i + 4 < st.length; i++) {
    if (!/ \\nPu$/.test(st[i]!)) continue;
    const node = st[i]!.replace(/ \\nPu$/, '');
    if (!isCpo(st[i + 1]!)) continue;
    const cm = st[i + 1]!.match(/^Cpo\((.+)\)$/);
    if (!cm) continue;
    if (kk(st[i + 2]!) !== kk(`${cm[1]} \\On`)) continue;
    if (kk(st[i + 3]!) !== kk(`${node} \\On`)) continue;
    if (!kk(st[i + 4]!).startsWith('Rcpo(')) continue;
    const s = [...st.slice(0, i + 1), ...st.slice(i + 4)];
    tryPush(s);
  }
  // IsCpo insert/delete: try duplicate IsCpo next to existing (in case a rule exists we missed)
  for (let i = 0; i < st.length; i++) {
    if (!/^IsCpo\(/.test(st[i]!)) continue;
    for (const pos of [i, i + 1]) {
      const s = st.slice();
      s.splice(pos, 0, st[i]!);
      tryPush(s);
    }
    // delete this IsCpo if duplicate exists
    const other = st.findIndex((x, j) => j !== i && kk(x) === kk(st[i]!));
    if (other >= 0) {
      const s = st.slice();
      s.splice(i, 1);
      tryPush(s);
    }
  }
  return out;
}

function searchMids(L: string, R: string, hyp: Hyp, ms = 30000, maxExp = 8000): string[] | null {
  if (fp(L) === fp(R)) return [];
  if (just(THM, L, R, hyp)) return [];
  type N = { st: string[]; parent: N | null };
  const start = split(L);
  const goalK = kk(join(split(R)));
  const open: N[] = [{ st: start, parent: null }];
  const seen = new Set([kk(join(start))]);
  let exp = 0;
  const t0 = Date.now();
  while (open.length && exp < maxExp && Date.now() - t0 < ms) {
    const n = open.shift()!;
    exp++;
    if (kk(join(n.st)) === goalK) {
      const path: string[] = [];
      for (let p: N | null = n; p; p = p.parent) path.unshift(join(p.st));
      return path.slice(1, -1);
    }
    for (const s of neighbors(n.st, hyp)) {
      const k = kk(join(s));
      if (seen.has(k)) continue;
      seen.add(k);
      open.push({ st: s, parent: n });
    }
  }
  return null;
}

function fixPart(proof: number, part: 'base' | 'then') {
  const steps = stepsFor(THM, part, proof);
  const hyp = part === 'then' ? hypFor(THM, proof) : null;
  const out: string[] = [steps[0]!];
  const inserted: Array<{ at: number; mids: string[] }> = [];
  for (let i = 0; i < steps.length - 1; i++) {
    const L = out[out.length - 1]!;
    const R = steps[i + 1]!;
    if (just(THM, L, R, hyp)) {
      out.push(R);
      continue;
    }
    console.log(`  search p${proof} ${part} ${i}->${i + 1}`);
    const mids = searchMids(L, R, hyp, 45000, 12000);
    if (!mids) {
      console.log('  NO PATH');
      console.log('   L', fp(L));
      console.log('   R', fp(R));
      out.push(R); // keep going to see others
      continue;
    }
    console.log('  mids', mids.length);
    for (const m of mids) {
      console.log('   ', fp(m));
      out.push(m);
    }
    inserted.push({ at: i, mids });
    out.push(R);
  }
  // verify full
  let fails = 0;
  for (let i = 0; i < out.length - 1; i++) {
    if (!just(THM, out[i]!, out[i + 1]!, hyp)) fails++;
  }
  console.log(`  result fails=${fails} pathLen=${out.length}`);
  return { out, inserted, fails };
}

const results: Record<string, unknown> = {};
for (let p = 0; p < 4; p++) {
  for (const part of ['base', 'then'] as const) {
    console.log(`\n======== p${p} ${part} ========`);
    results[`p${p}_${part}`] = fixPart(p, part);
  }
}
fs.writeFileSync('out/ch27-55-search.json', JSON.stringify(results, null, 0).slice(0, 50) + '...(truncated)');
// Write mids summary
const summary: string[] = [];
for (const [k, v] of Object.entries(results)) {
  const r = v as { fails: number; inserted: Array<{ at: number; mids: string[] }> };
  summary.push(`${k} fails=${r.fails} fixedHops=${r.inserted.length}`);
  for (const ins of r.inserted) {
    summary.push(`  hop ${ins.at}: ${ins.mids.length} mids`);
  }
}
console.log('\n' + summary.join('\n'));
fs.writeFileSync('out/ch27-55-mids-summary.txt', summary.join('\n'));
