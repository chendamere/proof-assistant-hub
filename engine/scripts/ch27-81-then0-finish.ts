/**
 * Clear the last 81 thenp0 fail:
 * reverse nsiin-35, park existing nPc past IsCpo/Pc, unfold IsCpo,
 * gradual reorder (park nPu), fold, greedy finish.
 */
import fs from 'fs';
import { just, stepsFor, hypFor, fingerprint as fp, ensure, dumpFails, Hyp } from './ch27-lab';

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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(thm: number, a: string, b: string, hyp: Hyp) {
  return just(thm, a, b, hyp) ?? null;
}
function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}

function greedy(thm: number, hyp: Hyp, start: string, target: string, max = 120): string[] | null {
  if (fp(start) === fp(target)) return [];
  let cur = start;
  const path: string[] = [];
  let guard = 0;
  while (fp(cur) !== fp(target) && guard++ < max) {
    const A = split(cur);
    const B = split(target);
    const pos = new Map<string, number[]>();
    B.forEach((g, i) => {
      const k = kk(g);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!),
        k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      if (!hop(thm, cur, next, hyp)) continue;
      cur = fp(next);
      path.push(cur);
      swapped = true;
      break;
    }
    if (!swapped) {
      if (hop(thm, cur, target, hyp)) {
        path.push(fp(target));
        return path.slice(0, -1);
      }
      return null;
    }
  }
  return fp(cur) === fp(target) ? path.slice(0, -1) : null;
}

function findMids(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  if (hop(thm, L, R, hyp)) return [];
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  // 1) reverse nsiin: i On, In Pn i → In Ps i, i On
  {
    const A = split(cur);
    const iIn = A.findIndex((x) => /^\\In\s+\\Pn/.test(x));
    if (iIn > 0) {
      const subj = A[iIn]!.replace(/^\\In\s+\\Pn\s+/, '').trim();
      const iOn = A.findIndex((x) => kk(x) === kk(`${subj} \\On`));
      if (iOn >= 0 && iOn + 1 === iIn) {
        const n = A.slice();
        n.splice(iOn, 2, `\\In \\Ps ${subj}`, `${subj} \\On`);
        if (!go(join(n))) return null;
      } else if (iIn + 1 === iOn) {
        // In Pn, i On — swap to On, In then reverse
        const n = A.slice();
        [n[iIn], n[iOn]] = [n[iOn]!, n[iIn]!];
        if (!go(join(n))) return null;
        const B = split(cur);
        const jOn = B.findIndex((x) => kk(x) === kk(`${subj} \\On`));
        const jIn = B.findIndex((x) => /^\\In\s+\\Pn/.test(x));
        if (jOn + 1 !== jIn) return null;
        const n2 = B.slice();
        n2.splice(jOn, 2, `\\In \\Ps ${subj}`, `${subj} \\On`);
        if (!go(join(n2))) return null;
      }
    }
  }

  // 2) Park existing r_1 nPc r to the right of IsCpo and Pc (so unfold won't dup-confuse)
  {
    const A0 = split(cur);
    const npcK = kk('r_1 \\nPc r');
    const isK = kk('IsCpo(r_1;r)');
    const pcK = kk('r_1 \\Pc r_10');
    let guard = 0;
    while (guard++ < 40) {
      const A = split(cur);
      const iNpc = A.findIndex((x) => kk(x) === npcK);
      const iIs = A.findIndex((x) => kk(x) === isK);
      const iPc = A.findIndex((x) => kk(x) === pcK);
      if (iNpc < 0 || iIs < 0) break;
      // want nPc after Pc (and thus after IsCpo)
      const targetPos = iPc >= 0 ? iPc : iIs;
      if (iNpc > targetPos) break;
      // swap nPc right
      if (iNpc + 1 >= A.length) break;
      const n = A.slice();
      [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
      if (!go(join(n))) {
        // try park nPu right first if blocking
        const iNpu = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
        if (iNpu >= 0 && iNpu < iNpc) {
          const n2 = A.slice();
          [n2[iNpu], n2[iNpu + 1]] = [n2[iNpu + 1]!, n2[iNpu]!];
          if (!go(join(n2))) return null;
          continue;
        }
        return null;
      }
    }
  }

  // 3) Park nPu right of IsCpo/Pc cluster before IsCpo relation dances
  {
    let guard = 0;
    while (guard++ < 30) {
      const A = split(cur);
      const iNpu = A.findIndex((x) => kk(x) === kk('r_1 \\nPu'));
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
      const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
      if (iNpu < 0 || iIs < 0) break;
      const right = Math.max(iIs, iPc >= 0 ? iPc : iIs);
      if (iNpu > right) break;
      if (iNpu + 1 >= A.length) break;
      const n = A.slice();
      [n[iNpu], n[iNpu + 1]] = [n[iNpu + 1]!, n[iNpu]!];
      if (!go(join(n))) break;
    }
  }

  // 4) Unfold IsCpo, greedy to unfolded R, fold
  const unfoldAll = (expr: string) => {
    let A = split(expr);
    for (let i = 0; i < A.length; ) {
      const p = parseIsCpo(A[i]!);
      if (p) {
        A.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
        i += 2;
      } else i++;
    }
    return join(A);
  };
  while (split(cur).some((x) => parseIsCpo(x))) {
    const A = split(cur);
    const i = A.findIndex((x) => parseIsCpo(x));
    const p = parseIsCpo(A[i]!)!;
    const n = A.slice();
    n.splice(i, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
    if (!go(join(n))) return null;
  }
  const UR = unfoldAll(R);
  if (fp(cur) !== fp(UR)) {
    const mids = greedy(thm, hyp, cur, UR, 150);
    if (!mids) {
      // try direct
      if (!hop(thm, cur, UR, hyp) || !go(UR)) {
        console.log('  stuck at unfolded reorder');
        console.log('  cur', split(cur).map(kk).join(' | '));
        console.log('  UR ', split(UR).map(kk).join(' | '));
        return null;
      }
    } else {
      for (const m of mids) if (!go(m)) return null;
      if (fp(cur) !== fp(UR) && !go(UR)) return null;
    }
  }
  // fold
  for (const tok of split(R)) {
    const p = parseIsCpo(tok);
    if (!p) continue;
    let guard = 0;
    while (guard++ < 50) {
      if (split(cur).some((x) => kk(x) === kk(tok))) break;
      const A = split(cur);
      const a = A.map(kk);
      const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
      const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
      if (i1 < 0 || i2 < 0) return null;
      if (Math.abs(i1 - i2) === 1) {
        const lo = Math.min(i1, i2);
        const n = A.slice();
        n.splice(lo, 2, `IsCpo(${p.i};${p.r})`);
        if (!go(join(n))) return null;
        break;
      }
      if (i1 < i2) {
        const n = A.slice();
        [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
        if (!go(join(n))) return null;
      } else {
        const n = A.slice();
        [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
        if (!go(join(n))) return null;
      }
    }
  }
  if (fp(cur) !== fp(R)) {
    const mids = greedy(thm, hyp, cur, R, 80);
    if (!mids) {
      if (!hop(thm, cur, R, hyp) || !go(R)) return null;
    } else {
      for (const m of mids) if (!go(m)) return null;
      if (fp(cur) !== fp(R) && !go(R)) return null;
    }
  }
  return path.filter((p) => fp(p) !== fp(R));
}

function syncTex(thm: number, proofIdx: number, part: 'base' | 'then', steps: string[]) {
  const TEX_PATH = 'src/data/theorems/Recursive_Function_Rcpo.tex';
  const snips: Record<string, RegExp> = {
    '81:0': /\\\[, IsCpo\(r_1;r\), r_1 \\Pc r_\{10\},[\s\S]*?induction\s*\\;\s*proof:/,
    '81:1': /Rcpo\(i;r\), Rcpo\(r_1;r\), r_1 \\Os, &Tm\(r_\{10\}\), \\Rq[\s\S]*?induction\s*\\;\s*proof:/,
  };
  const re = snips[`${thm}:${proofIdx}`];
  if (!re) return;
  let tex = fs.readFileSync(TEX_PATH, 'utf8');
  const m = tex.match(re);
  if (!m || m.index == null) return;
  const mathBegin = tex.indexOf('\\begin{math}', m.index + m[0].length);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p1 = body.search(/premise\s*(?:\\;)?\s*1\s*:/);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  const fmt = (s: string) => fp(s).replace(/^,/, '').replace(/,$/, '');
  const rqLines = (arr: string[], firstBare: boolean) =>
    arr
      .map((s, i) => {
        const b = fmt(s);
        if (i === 0 && firstBare) return `,${b},\\\\`;
        return `\\Rq,${b},\\\\`;
      })
      .join('\n');
  if (part === 'base') {
    const afterP1 = body.indexOf('\n', p1) + 1;
    body = body.slice(0, afterP1) + rqLines(steps, true) + '\n' + body.slice(p2);
  } else {
    const afterP2 = body.indexOf('\n', p2) + 1;
    const hypRegion = body.slice(afterP2, concl);
    const ri = hypRegion.search(/\\Ri\b/);
    const riLineEnd = hypRegion.indexOf('\n', ri);
    const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
    body = body.slice(0, afterP2) + hypHeader + '\n' + rqLines(steps, false) + '\n' + body.slice(concl);
  }
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX_PATH, tex);
  console.log('synced TeX', thm, proofIdx, part, steps.length);
}

const thm = 81;
const hyp = hypFor(thm, 0);
let steps = stepsFor(thm, 'then', 0).map(fp);
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!hop(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
}
console.log('initial fails', fails);
for (const i of [...fails].sort((a, b) => b - a)) {
  console.log('try', i);
  const mids = findMids(thm, hyp, steps[i]!, steps[i + 1]!);
  if (!mids) {
    console.log('BLOCKED', i);
    continue;
  }
  console.log('+', mids.length);
  steps.splice(i + 1, 0, ...mids.map(fp));
}
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) =>
  k.startsWith('Recursive_Function_Rcpo::81::')
)!;
ind.proofs[key][0].then = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
syncTex(81, 0, 'then', steps);
const bak = JSON.parse(fs.readFileSync('engine/scripts/ch27-80-83-backup.json', 'utf8'));
bak['81:then:0'] = steps;
fs.writeFileSync('engine/scripts/ch27-80-83-backup.json', JSON.stringify(bak, null, 2));
console.log('final', dumpFails(thm, 'then', 0));
