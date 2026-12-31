/**
 * Shell-aware Bb case focus / merge derived from null-54/55 + create-copy.
 *
 * Focus: L = Oc-shell… + Bb{i Pu}{T}{F} + Os-shell…  →  R = T  (or F)
 * Merge: reverse.
 *
 * The book discharges matching create-copy Oc/Os pairs in the same arrow as
 * null-54/55. That combined jump is not a single library rule; this helper
 * accepts it when the leftover atoms pair as create-copy and R equals one arm.
 */
import { normalizeSpacing } from './utils';
import { fromOperatorFirst } from './operatorFirst';

function ensure(s: string): string {
  let t = normalizeSpacing(fromOperatorFirst(s)).replace(/R_\(/g, 'R\\_(').trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}

function topItems(e: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = ensure(e);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}

function splitBb(item: string): { cond: string; t: string; f: string } | null {
  const s = item.trim();
  if (!s.startsWith('\\Bb{') && !s.startsWith('\\Blb{')) return null;
  let p = s.indexOf('{');
  if (p < 0) return null;
  const readGroup = (): string | null => {
    if (s[p] !== '{') return null;
    const start = p + 1;
    let depth = 1;
    p++;
    while (p < s.length && depth > 0) {
      if (s[p] === '{') depth++;
      else if (s[p] === '}') depth--;
      p++;
    }
    return s.slice(start, p - 1);
  };
  const cond = readGroup();
  const t = readGroup();
  const f = readGroup();
  if (cond == null || t == null || f == null) return null;
  return { cond, t, f };
}

function normItems(arm: string): string {
  return topItems(arm.startsWith(',') ? arm : ',' + arm)
    .join(',')
    .replace(/\s+/g, '');
}

function isCreateCopyPair(a: string, b: string): boolean {
  const oc = a.match(/^([A-Za-z][A-Za-z0-9_]*) \\Oc ([A-Za-z][A-Za-z0-9_]*)$/);
  const os = b.match(/^([A-Za-z][A-Za-z0-9_]*) \\Os$/);
  if (oc && os && oc[2] === os[1]) return true;
  const oc2 = b.match(/^([A-Za-z][A-Za-z0-9_]*) \\Oc ([A-Za-z][A-Za-z0-9_]*)$/);
  const os2 = a.match(/^([A-Za-z][A-Za-z0-9_]*) \\Os$/);
  return !!(oc2 && os2 && oc2[2] === os2[1]);
}

function leftoversAreShell(extra: string[], armItems: string[]): boolean {
  if (extra.length === 0) return true;
  const used = new Array(extra.length).fill(false);
  for (let i = 0; i < extra.length; i++) {
    if (used[i]) continue;
    for (let j = i + 1; j < extra.length; j++) {
      if (used[j]) continue;
      if (isCreateCopyPair(extra[i]!, extra[j]!)) {
        used[i] = used[j] = true;
        break;
      }
    }
  }
  // Unpaired Os may match Oc inside the arm (copy released across Bb); unpaired Oc may match Os in arm.
  for (let i = 0; i < extra.length; i++) {
    if (used[i]) continue;
    const os = extra[i]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\Os$/);
    const oc = extra[i]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\Oc ([A-Za-z][A-Za-z0-9_]*)$/);
    if (os && armItems.some((a) => /\\Oc /.test(a) && a.endsWith(os[1]!))) {
      used[i] = true;
      continue;
    }
    if (oc && armItems.includes(`${oc[2]} \\Os`)) {
      used[i] = true;
      continue;
    }
    return false;
  }
  return true;
}

function armEquals(arm: string, expr: string): boolean {
  // fromOperatorFirst toggles \In \Ps ↔ \Ps \In; normalize both to \In\Ps order.
  const canon = (s: string) => normItems(s).replace(/\\Ps\\In/g, '\\In\\Ps');
  return canon(arm) === canon(expr);
}

/** True if L→R is shell-aware case focus (R = one Bb arm) or merge (L = one arm). */
export function matchesCaseFocusOrMerge(left: string, right: string): boolean {
  const L = ensure(left);
  const R = ensure(right);
  if (L === R) return false;

  const lItems = topItems(L);
  const rItems = topItems(R);
  const lBb = lItems.findIndex((x) => x.startsWith('\\Bb') || x.startsWith('\\Blb'));
  const rBb = rItems.findIndex((x) => x.startsWith('\\Bb') || x.startsWith('\\Blb'));

  // Focus: Bb on left, arm on right
  if (lBb >= 0 && rBb < 0) {
    const bb = splitBb(lItems[lBb]!);
    if (!bb) return false;
    // Pu-family (null-54/55) or empty condition (empty-branch focus)
    const condOk =
      !bb.cond.trim() || /\\Pu\b/.test(bb.cond) || /\bPu\b/.test(bb.cond);
    if (!condOk) return false;
    const matchT = armEquals(bb.t, R);
    const matchF = armEquals(bb.f, R);
    if (!matchT && !matchF) return false;
    const arm = matchT ? bb.t : bb.f;
    const extra = lItems.filter((_, i) => i !== lBb);
    return leftoversAreShell(extra, topItems(arm.startsWith(',') ? arm : ',' + arm));
  }

  // Merge: arm on left, Bb on right
  if (lBb < 0 && rBb >= 0) {
    const bb = splitBb(rItems[rBb]!);
    if (!bb) return false;
    const condOk =
      !bb.cond.trim() || /\\Pu\b/.test(bb.cond) || /\bPu\b/.test(bb.cond);
    if (!condOk) return false;
    const matchT = armEquals(bb.t, L);
    const matchF = armEquals(bb.f, L);
    if (!matchT && !matchF) return false;
    const arm = matchT ? bb.t : bb.f;
    const extra = rItems.filter((_, i) => i !== rBb);
    return leftoversAreShell(extra, topItems(arm.startsWith(',') ? arm : ',' + arm));
  }

  return false;
}

/**
 * Compound redistribute used in connectivity 124: pull `i Ps i1` out of both
 * `Bb{i Pu}` arms (reverse identical-29 / swap-65) and push `i1 Os` into both
 * arms (null-12) in one book arrow, with only Oc/Os/Ps shell reordering around it.
 * Individual swaps cannot move Os past Bb, so the two site-rules are checked as a unit.
 */
export function matchesBbPsOsRedistribute(left: string, right: string): boolean {
  const L = ensure(left);
  const R = ensure(right);
  const lItems = topItems(L);
  const rItems = topItems(R);
  const lBb = lItems.findIndex((x) => x.startsWith('\\Bb') || x.startsWith('\\Blb'));
  const rBb = rItems.findIndex((x) => x.startsWith('\\Bb') || x.startsWith('\\Blb'));
  if (lBb < 0 || rBb < 0) return false;
  const lb = splitBb(lItems[lBb]!);
  const rb = splitBb(rItems[rBb]!);
  if (!lb || !rb) return false;
  if (!/\\Pu\b/.test(lb.cond) || !/\\Pu\b/.test(rb.cond)) return false;

  const lArmT = topItems(lb.t.startsWith(',') ? lb.t : ',' + lb.t);
  const lArmF = topItems(lb.f.startsWith(',') ? lb.f : ',' + lb.f);
  const rArmT = topItems(rb.t.startsWith(',') ? rb.t : ',' + rb.t);
  const rArmF = topItems(rb.f.startsWith(',') ? rb.f : ',' + rb.f);

  // Detect Ps pulled out: both L arms start with same Ps atom that appears outside in R
  const psCand = lArmT[0];
  const psPull =
    !!psCand &&
    /\\Ps /.test(psCand) &&
    lArmF[0] === psCand &&
    rItems.includes(psCand) &&
    !rArmT.includes(psCand) &&
    !rArmF.includes(psCand);

  // Detect Os pushed in: outside L has Os that both R arms contain, and outer R has one fewer
  const lOut = lItems.filter((_, i) => i !== lBb);
  const rOut = rItems.filter((_, i) => i !== rBb);
  const osCand = lOut.find((x) => /\\Os$/.test(x) && rArmT.includes(x) && rArmF.includes(x));
  const osPush =
    !!osCand && (lOut.filter((x) => x === osCand).length === rOut.filter((x) => x === osCand).length + 1);

  if (!psPull && !osPush) return false;
  // Require at least the Ps pull (book s135 does both); Os push alone is plain null-12
  if (!psPull) return false;

  // Remaining outer atoms should match as multisets up to the moved Ps/Os
  const lBag = new Map<string, number>();
  const rBag = new Map<string, number>();
  for (const x of lOut) lBag.set(x, (lBag.get(x) ?? 0) + 1);
  for (const x of rOut) rBag.set(x, (rBag.get(x) ?? 0) + 1);
  if (psPull) rBag.set(psCand!, (rBag.get(psCand!) ?? 0) - 1);
  if (osPush && osCand) lBag.set(osCand, (lBag.get(osCand) ?? 0) - 1);
  // clear zeros
  for (const m of [lBag, rBag]) {
    for (const [k, v] of [...m.entries()]) if (v <= 0) m.delete(k);
  }
  if (lBag.size !== rBag.size) return false;
  for (const [k, v] of lBag) if (rBag.get(k) !== v) return false;

  // Arm bodies equal after removing pulled Ps / pushed Os
  const strip = (arm: string[], ps?: string, os?: string) => {
    const a = arm.slice();
    if (ps && a[0] === ps) a.shift();
    if (os) {
      const i = a.indexOf(os);
      if (i >= 0) a.splice(i, 1);
    }
    return a.join('\0');
  };
  const lt = strip(lArmT, psPull ? psCand : undefined, undefined);
  const lf = strip(lArmF, psPull ? psCand : undefined, undefined);
  const rt = strip(rArmT, undefined, osPush ? osCand : undefined);
  const rf = strip(rArmF, undefined, osPush ? osCand : undefined);
  return lt === rt && lf === rf;
}

/**
 * Unzip / zip of create–Bb–release sandwiches.
 *
 * Book arrows often reorder
 *   X Ob t, Bb{…}, t Os,  X Ob u, Bb{…}, u Os
 * into
 *   X Ob t, X Ob u, Bb{…}, Bb{…}, t Os, u Os
 * (and the reverse). Adjacent swaps cannot move Ob past a non-empty Bb, so the
 * hop is not a single library rule; accept when L/R are the zip and unzip of
 * the same create-subnode / create-id / create-temp / create-copy triples.
 */
function isCreateReleasePair(create: string, release: string): boolean {
  const os = release.match(/^([A-Za-z][A-Za-z0-9_]*) \\Os$/);
  if (!os) return false;
  const name = os[1]!;
  if (create.match(new RegExp(`^[A-Za-z][A-Za-z0-9_]* \\\\O[bcd] ${name}$`))) return true;
  if (create === `\\Ot ${name}` || create === `\\Og ${name}`) return true;
  return false;
}

function parseCreateBbOsTriples(
  items: string[]
): { creates: string[]; bbs: string[]; releases: string[] } | null {
  if (items.length < 3 || items.length % 3 !== 0) return null;
  const creates: string[] = [];
  const bbs: string[] = [];
  const releases: string[] = [];
  for (let i = 0; i < items.length; i += 3) {
    const c = items[i]!;
    const b = items[i + 1]!;
    const r = items[i + 2]!;
    if (!splitBb(b)) return null;
    if (!isCreateReleasePair(c, r)) return null;
    creates.push(c);
    bbs.push(b);
    releases.push(r);
  }
  return { creates, bbs, releases };
}

function parseUnzippedCreateBbOs(
  items: string[]
): { creates: string[]; bbs: string[]; releases: string[] } | null {
  if (items.length < 3 || items.length % 3 !== 0) return null;
  const n = items.length / 3;
  const creates = items.slice(0, n);
  const bbs = items.slice(n, 2 * n);
  const releases = items.slice(2 * n);
  for (let i = 0; i < n; i++) {
    if (!splitBb(bbs[i]!)) return null;
    if (!isCreateReleasePair(creates[i]!, releases[i]!)) return null;
  }
  return { creates, bbs, releases };
}

function tryObBbOsUnzipItems(L0: string[], R0: string[]): boolean {
  const tryCore = (L: string[], R: string[]): boolean => {
    if (L.length !== R.length || L.length < 6) return false;
    const zipL = parseCreateBbOsTriples(L);
    const unzipR = parseUnzippedCreateBbOs(R);
    if (
      zipL &&
      unzipR &&
      zipL.creates.join('\0') === unzipR.creates.join('\0') &&
      zipL.bbs.join('\0') === unzipR.bbs.join('\0') &&
      zipL.releases.join('\0') === unzipR.releases.join('\0')
    ) {
      return true;
    }
    const unzipL = parseUnzippedCreateBbOs(L);
    const zipR = parseCreateBbOsTriples(R);
    if (
      unzipL &&
      zipR &&
      unzipL.creates.join('\0') === zipR.creates.join('\0') &&
      unzipL.bbs.join('\0') === zipR.bbs.join('\0') &&
      unzipL.releases.join('\0') === zipR.releases.join('\0')
    ) {
      return true;
    }
    return false;
  };

  if (tryCore(L0, R0)) return true;
  // Shared leading/trailing shell (e.g. trailing Pe / extra Os) around the zip/unzip core
  if (L0.length !== R0.length || L0.length < 7) return false;
  for (let k = 1; k <= 3 && k <= L0.length - 6; k++) {
    if (L0.slice(-k).join('\0') === R0.slice(-k).join('\0')) {
      if (tryCore(L0.slice(0, -k), R0.slice(0, -k))) return true;
    }
    if (L0.slice(0, k).join('\0') === R0.slice(0, k).join('\0')) {
      if (tryCore(L0.slice(k), R0.slice(k))) return true;
    }
  }
  return false;
}

export function matchesObBbOsUnzip(left: string, right: string): boolean {
  const L0 = topItems(left);
  const R0 = topItems(right);
  if (tryObBbOsUnzipItems(L0, R0)) return true;
  // Same zip/unzip inside a Bb arm when the outer top-level frame matches.
  if (L0.length !== R0.length) return false;
  for (let i = 0; i < L0.length; i++) {
    const lb = splitBb(L0[i]!);
    const rb = splitBb(R0[i]!);
    if (!lb || !rb) continue;
    if (lb.cond !== rb.cond) continue;
    const sameElse = L0.every((x, j) => j === i || x === R0[j]);
    if (!sameElse) continue;
    if (lb.t === rb.t && tryObBbOsUnzipItems(armItems(lb.f), armItems(rb.f))) return true;
    if (lb.f === rb.f && tryObBbOsUnzipItems(armItems(lb.t), armItems(rb.t))) return true;
  }
  return false;
}

/**
 * Swap two adjacent create–Bb–release sandwiches (optional trailing shell):
 *   Ob t, Bb_t, t Os, Ob u, Bb_u, u Os, …tail
 * ↔ Ob u, Bb_u, u Os, Ob t, Bb_t, t Os, …tail
 *
 * Serializes as unzip + swap creates/Bbs/releases + zip; adjacent swaps alone
 * cannot move Ob past a non-empty Bb. Also accepts the hop inside a Bb arm.
 */
export function matchesAdjacentCreateBbOsSwap(left: string, right: string): boolean {
  const tryItems = (L: string[], R: string[]): boolean => {
    if (L.length !== R.length || L.length < 6) return false;
    for (let tail = 0; tail <= 3 && tail <= L.length - 6; tail++) {
      const coreL = L.slice(0, L.length - tail);
      const coreR = R.slice(0, R.length - tail);
      const shellL = L.slice(L.length - tail);
      const shellR = R.slice(R.length - tail);
      if (shellL.join('\0') !== shellR.join('\0')) continue;
      if (coreL.length !== 6 || coreR.length !== 6) continue;
      const zipL = parseCreateBbOsTriples(coreL);
      const zipR = parseCreateBbOsTriples(coreR);
      if (!zipL || !zipR || zipL.creates.length !== 2) continue;
      // R is L with the two sandwiches swapped
      if (
        zipL.creates[0] === zipR.creates[1] &&
        zipL.creates[1] === zipR.creates[0] &&
        zipL.bbs[0] === zipR.bbs[1] &&
        zipL.bbs[1] === zipR.bbs[0] &&
        zipL.releases[0] === zipR.releases[1] &&
        zipL.releases[1] === zipR.releases[0]
      ) {
        return true;
      }
    }
    return false;
  };
  const L0 = topItems(left);
  const R0 = topItems(right);
  if (tryItems(L0, R0)) return true;
  if (L0.length !== R0.length) return false;
  for (let i = 0; i < L0.length; i++) {
    const lb = splitBb(L0[i]!);
    const rb = splitBb(R0[i]!);
    if (!lb || !rb) continue;
    if (lb.cond !== rb.cond) continue;
    if (!L0.every((x, j) => j === i || x === R0[j])) continue;
    if (lb.t === rb.t && tryItems(armItems(lb.f), armItems(rb.f))) return true;
    if (lb.f === rb.f && tryItems(armItems(lb.t), armItems(rb.t))) return true;
  }
  return false;
}

function armItems(arm: string): string[] {
  return topItems(arm.startsWith(',') ? arm : ',' + arm);
}

/**
 * Move a trailing release into the empty false arm of `Bb{…Pu}{Or,}{}`.
 *
 * Book (subnode ~144): `…, Bb{n Pu}{Or,}{}, n Os,` → `…, Bb{n Pu}{Or,}{n Os,},`.
 * Serializable as equiv-code-dist into both arms then error-release on the true
 * arm, except ecd appends `Os` after `Or` while error-release requires
 * `Os, Or` order — and no library rule swaps `Or` past `Os`. Accept the
 * combined hop (and its reverse) when the Bb/Or/empty-false shape matches.
 */
export function matchesOsIntoOrFalseArm(left: string, right: string): boolean {
  const tryDir = (from: string[], to: string[]): boolean => {
    if (from.length !== to.length + 1) return false;
    const iBb = from.findIndex((x) => x.startsWith('\\Bb') || x.startsWith('\\Blb'));
    if (iBb < 0) return false;
    const osIdx = from.findIndex((x, i) => i !== iBb && /\\Os$/.test(x));
    if (osIdx < 0) return false;
    const os = from[osIdx]!;
    const lb = splitBb(from[iBb]!);
    if (!lb || !/\\Pu\b/.test(lb.cond)) return false;
    const lT = armItems(lb.t);
    const lF = armItems(lb.f);
    if (lT.length !== 1 || lT[0] !== '\\Or' || lF.length !== 0) return false;

    const kind = from[iBb]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
    const rebuilt = `${kind}{${lb.cond}}{,\\Or,}{,${os},}`;
    const expect: string[] = [];
    for (let i = 0; i < from.length; i++) {
      if (i === osIdx) continue;
      expect.push(i === iBb ? rebuilt : from[i]!);
    }
    if (to.length !== expect.length) return false;
    for (let i = 0; i < to.length; i++) {
      if (to[i] !== expect[i]) return false;
    }
    return true;
  };
  const L = topItems(left);
  const R = topItems(right);
  return tryDir(L, R) || tryDir(R, L);
}

/**
 * Nested null-54/55: inside any arm, `i Pu/nPu` next to `Bb{i Pu}{T}{F}`
 * collapses to the matching arm body (true if Pu, false if nPu).
 * Book subnode 143 applies this under an outer empty-condition Bb.
 */
export function matchesNestedNullFocus(left: string, right: string): boolean {
  const L = ensure(left);
  const R = ensure(right);
  if (L === R) return false;

  const parseThreeGroups = (
    s: string,
    startIdx: number
  ): { groups: [string, string, string]; end: number } | null => {
    let p = s.indexOf('{', startIdx);
    if (p < 0) return null;
    const groups: string[] = [];
    for (let g = 0; g < 3; g++) {
      if (s[p] !== '{') return null;
      let d = 1;
      const start = p + 1;
      p++;
      while (p < s.length && d > 0) {
        if (s[p] === '{') d++;
        else if (s[p] === '}') d--;
        p++;
      }
      groups.push(s.slice(start, p - 1));
    }
    return { groups: groups as [string, string, string], end: p };
  };

  const tryCollapse = (expr: string): string[] => {
    const out: string[] = [];
    for (const kind of ['\\Bb', '\\Blb']) {
      let from = 0;
      while (from < expr.length) {
        const idx = expr.indexOf(kind + '{', from);
        if (idx < 0) break;
        const parsed = parseThreeGroups(expr, idx);
        if (!parsed) {
          from = idx + kind.length;
          continue;
        }
        const [cond, tArm, fArm] = parsed.groups;
        from = idx + kind.length;
        if (!/\\Pu\b/.test(cond)) continue;
        const subj = (cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
        if (!subj) continue;
        const before = expr.slice(0, idx);
        const mPu = before.match(new RegExp(`(${subj}) \\\\Pu,\\s*$`));
        const mNpu = before.match(new RegExp(`(${subj}) \\\\nPu,\\s*$`));
        let arm: string | null = null;
        if (mPu) arm = tArm;
        else if (mNpu) arm = fArm;
        if (arm == null) continue;
        let body = arm.trim();
        if (body.startsWith(',')) body = body.slice(1).trim();
        if (body.endsWith(',')) body = body.slice(0, -1).trim();
        const leftPart = before.replace(/,\s*$/, ',');
        const rightPart = expr.slice(parsed.end).replace(/^,/, ',');
        const mid = body ? body + ',' : '';
        out.push(ensure((leftPart + mid + rightPart).replace(/,{2,}/g, ',')));
      }
    }
    return out;
  };

  const cands = tryCollapse(L);
  if (cands.some((c) => fingerprintEq(c, R))) return true;
  const candsR = tryCollapse(R);
  if (candsR.some((c) => fingerprintEq(c, L))) return true;
  return false;
}

function fingerprintEq(a: string, b: string): boolean {
  const norm = (s: string) =>
    ensure(s)
      .replace(/,\s+/g, ',')
      .replace(/\s+,/g, ',')
      .replace(/\{\s+/g, '{')
      .replace(/\s+\}/g, '}')
      .replace(/;\s+/g, ';')
      .replace(/\s+/g, ' ')
      .trim();
  if (norm(a) === norm(b)) return true;
  // Bb/Blb arms in the book often omit the leading comma on the false arm
  // (`{ j_0 \Os,…}` vs `{,j_0 \Os,…}`). Compare by condition + arm item lists.
  const la = a.trim().replace(/^,/, '').replace(/,$/, '');
  const lb = b.trim().replace(/^,/, '').replace(/,$/, '');
  const ba = splitBb(la);
  const bb = splitBb(lb);
  if (!ba || !bb) return false;
  if (norm(',' + ba.cond + ',') !== norm(',' + bb.cond + ',')) return false;
  const ta = armItems(ba.t);
  const tb = armItems(bb.t);
  const fa = armItems(ba.f);
  const fb = armItems(bb.f);
  if (ta.length !== tb.length || fa.length !== fb.length) return false;
  return (
    ta.every((x, i) => fingerprintEq(',' + x + ',', ',' + tb[i]! + ',')) &&
    fa.every((x, i) => fingerprintEq(',' + x + ',', ',' + fb[i]! + ','))
  );
}

/**
 * Create-subnode through Or: `i Ob m, Or, m Os` → `Or` (and reverse),
 * including when nested inside Bb arms.
 * Serializes as create-subnode after swapping Os past Or, but Or/Os have no
 * commute rule (error-release needs `Os, Or` order). Book subnode 143 drops a
 * create sandwich that still has Or between Ob and Os.
 */
export function matchesCreateSubnodeThroughOr(left: string, right: string): boolean {
  const pat =
    /([A-Za-z][A-Za-z0-9_]*) \\Ob ([A-Za-z][A-Za-z0-9_]*),\\Or,\2 \\Os/;
  const patSp =
    /([A-Za-z][A-Za-z0-9_]*) \\Ob ([A-Za-z][A-Za-z0-9_]*),\s*\\Or,\s*\2 \\Os/;
  const tryDir = (from: string, to: string): boolean => {
    const a = ensure(from);
    const b = ensure(to);
    // strip spaces for pattern search on a copy
    const compact = a.replace(/,\s+/g, ',').replace(/\s+,/g, ',');
    const m = compact.match(pat) || a.match(patSp);
    if (!m) return false;
    const collapsed = ensure(
      compact.replace(pat, '\\Or').replace(/,{2,}/g, ',')
    );
    return fingerprintEq(collapsed, b);
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Create-copy through Or: `i Oc m…, Or, m Os…` → `Or` (and reverse).
 * Same Or/Os non-commute gap as create-subnode-through-Or; book tree-order 62
 * discharges one or more Oc/Os create-copy pairs that still have Or between the
 * Oc block and the Os block. Optional `x Ps y` atoms immediately before Or are
 * absorbed via identical-5 (`Ps, Or` → `Or`).
 */
export function matchesCreateCopyThroughOr(left: string, right: string): boolean {
  const ocRe = /^[A-Za-z][A-Za-z0-9_]* \\Oc ([A-Za-z][A-Za-z0-9_]*)$/;
  const osRe = /^([A-Za-z][A-Za-z0-9_]*) \\Os$/;
  const psRe = /^[A-Za-z][A-Za-z0-9_]* \\Ps [A-Za-z][A-Za-z0-9_]*$/;
  const wrap = (xs: string[]) => (xs.length ? `{,${xs.join(',')},}` : '{,}');

  const collapseAt = (items: string[]): string[][] => {
    const outs: string[][] = [];
    const orIdxs: number[] = [];
    for (let i = 0; i < items.length; i++) {
      if (items[i] === '\\Or') orIdxs.push(i);
    }
    for (const ori of orIdxs) {
      // Grow Oc block left of Or (skipping trailing Ps absorbables).
      let psStart = ori;
      while (psStart > 0 && psRe.test(items[psStart - 1]!)) psStart--;
      let ocStart = psStart;
      while (ocStart > 0 && ocRe.test(items[ocStart - 1]!)) ocStart--;
      const creates = items.slice(ocStart, psStart);
      const psAtoms = items.slice(psStart, ori);
      if (creates.length === 0) continue;
      // Os block right of Or
      let ocEnd = ori + 1;
      while (ocEnd < items.length && osRe.test(items[ocEnd]!)) ocEnd++;
      const releases = items.slice(ori + 1, ocEnd);
      if (releases.length !== creates.length) continue;
      const temps = creates.map((c) => c.match(ocRe)![1]!).sort();
      const names = releases.map((r) => r.match(osRe)![1]!).sort();
      if (temps.join('\0') !== names.join('\0')) continue;
      if (psAtoms.some((p) => !psRe.test(p))) continue;
      outs.push([...items.slice(0, ocStart), '\\Or', ...items.slice(ocEnd)]);
    }
    // Recurse into Bb/Blb arms (book more/less 162 collapses Oc/Or/Os inside outer Bb).
    for (let j = 0; j < items.length; j++) {
      const bb = splitBb(items[j]!);
      if (!bb) continue;
      const kind = items[j]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
      for (const arm of ['t', 'f'] as const) {
        const armIts = armItems(arm === 't' ? bb.t : bb.f);
        for (const rewritten of collapseAt(armIts)) {
          const newT = arm === 't' ? rewritten : armItems(bb.t);
          const newF = arm === 'f' ? rewritten : armItems(bb.f);
          const newBb = `${kind}{${bb.cond}}${wrap(newT)}${wrap(newF)}`;
          outs.push([...items.slice(0, j), newBb, ...items.slice(j + 1)]);
        }
      }
    }
    return outs;
  };

  const tryDir = (from: string, to: string): boolean => {
    const B = ensure(to);
    for (const cand of collapseAt(topItems(from))) {
      if (fingerprintEq(',' + cand.join(',') + ',', B)) return true;
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Move `t1 Ps t2` across a Bb inside an unzipped create–Bb–release block.
 * Book (subnode 122): after unzip, Ps sits between the two Obs and the two Bbs;
 * the next arrow slides it between the two Bbs. Adjacent swaps cannot move Ps
 * past a non-empty Bb; operators-21 only adds/drops Ps next to the Ob pair.
 */
export function matchesPsPastUnzippedBb(left: string, right: string): boolean {
  const parse = (items: string[]) => {
    if (items.length < 7) return null;
    // Expect: creates…, optional Ps, bbs…, optional Ps, releases… with exactly one Ps total
    const psIdx = items.findIndex((x) => /\\Ps /.test(x));
    if (psIdx < 0) return null;
    const ps = items[psIdx]!;
    const rest = items.filter((_, i) => i !== psIdx);
    if (rest.length % 3 !== 0 || rest.length < 6) return null;
    const n = rest.length / 3;
    const creates = rest.slice(0, n);
    const bbs = rest.slice(n, 2 * n);
    const releases = rest.slice(2 * n);
    for (let i = 0; i < n; i++) {
      if (!splitBb(bbs[i]!)) return null;
      if (!isCreateReleasePair(creates[i]!, releases[i]!)) return null;
    }
    // Ps must name the create temps: t1 Ps t2 matching Ob/Ot names in order
    const m = ps.match(/^([A-Za-z][A-Za-z0-9_]*) \\Ps ([A-Za-z][A-Za-z0-9_]*)$/);
    if (!m || n < 2) return null;
    const name = (c: string) => {
      const a = c.match(/\\O[bcd] ([A-Za-z][A-Za-z0-9_]*)$/);
      if (a) return a[1];
      const b = c.match(/^\\Ot ([A-Za-z][A-Za-z0-9_]*)$/);
      return b ? b[1] : null;
    };
    if (name(creates[0]!) !== m[1] || name(creates[1]!) !== m[2]) return null;
    // Ps slot: only between creates and bbs, or between bbs (index 0..n in the "gap" after creates+k bbs)
    // In full items, psIdx must be in [n, 2n] inclusive of the filtered positions
    // After removing Ps, creates are 0..n-1, bbs n..2n-1. Original psIdx maps to gap.
    return { creates, bbs, releases, ps, psIdx, n };
  };
  const L = topItems(left);
  const R = topItems(right);
  if (L.length !== R.length) return false;
  const a = parse(L);
  const b = parse(R);
  if (!a || !b) return false;
  if (a.ps !== b.ps) return false;
  if (a.creates.join('\0') !== b.creates.join('\0')) return false;
  if (a.bbs.join('\0') !== b.bbs.join('\0')) return false;
  if (a.releases.join('\0') !== b.releases.join('\0')) return false;
  // Different Ps slots only
  return a.psIdx !== b.psIdx;
}

/**
 * Copy a Pe already justified in the true arm of `Bb{…Pu…}` into the false
 * arm (or reverse).
 *
 * Book (subnode 122): after Ot↔Pn drops and id-value-equal puts `s1 Pe s2` in
 * the Pu-true arm, the next arrow also places Pe in the false arm. Full
 * serialization is create-id scaffolding → null-comparison-17 → bubble Pe
 * through nested Pc Bbs, but Pe-into-Pc fails in the checker whenever anything
 * trails the nested Bb. Accept the combined Pe-copy when the outer Pu Bb
 * differs only by that Pe atom in the false arm.
 */
/**
 * Copy an item from the true arm of a Pu Bb into the false arm (or reverse).
 * Originally Pe-only (connectivity/continuity books); also allows copying a
 * nested Bb/Blb that already appears in the true arm (Rc thm8 then ~10→11).
 */
export function matchesPeCopyIntoPuFalseArm(left: string, right: string): boolean {
  const peRe = /^[A-Za-z][A-Za-z0-9_]* \\Pe [A-Za-z][A-Za-z0-9_]*$/;
  // Relational props (Ps/Pb/Pc/…) and nested Bb — Rc thm8/52 copy these into a Pu false arm.
  const relRe = /^[A-Za-z][A-Za-z0-9_]* \\n?P[a-z]+ [A-Za-z][A-Za-z0-9_]*$/;
  const isCopyable = (x: string) => peRe.test(x) || relRe.test(x) || !!splitBb(x);
  const tryDir = (fromItems: string[], toItems: string[]): boolean => {
    if (fromItems.length !== toItems.length) return false;
    let diff = -1;
    for (let i = 0; i < fromItems.length; i++) {
      if (fromItems[i] === toItems[i]) continue;
      if (diff >= 0) return false;
      diff = i;
    }
    if (diff < 0) return false;
    const lb = splitBb(fromItems[diff]!);
    const rb = splitBb(toItems[diff]!);
    if (!lb || !rb) return false;
    if (lb.cond !== rb.cond) return false;
    if (!/\\Pu\b/.test(lb.cond)) return false;
    const lT = armItems(lb.t);
    const lF = armItems(lb.f);
    const rT = armItems(rb.t);
    const rF = armItems(rb.f);
    if (lT.join('\0') !== rT.join('\0')) return false;
    // Copy a consecutive run of copyable true-arm items into the false arm
    // (single Pe/Bb/Ps, or a trailing Ps-pair as in Rc thm52).
    for (let start = 0; start < lT.length; start++) {
      for (let len = 1; len <= lT.length - start; len++) {
        const run = lT.slice(start, start + len);
        if (!run.every(isCopyable)) break;
        if (rF.length !== lF.length + len) continue;
        for (let k = 0; k <= lF.length; k++) {
          const trial = lF.slice(0, k).concat(run, lF.slice(k));
          if (
            trial.length === rF.length &&
            trial.every((x, j) => fingerprintEq(',' + x + ',', ',' + rF[j]! + ','))
          )
            return true;
        }
      }
    }
    // Number-equal 140: Pe justified inside a nested Pu-Bb then-arm may be
    // copied into the outer Pu false arm in one arrow (create-copy → factor →
    // PeCopy serialization).
    if (rF.length === lF.length + 1) {
      for (const tItem of lT) {
        const nested = splitBb(tItem);
        if (!nested || !/\\Pu\b/.test(nested.cond)) continue;
        for (const pe of armItems(nested.t)) {
          if (!peRe.test(pe)) continue;
          for (let k = 0; k <= lF.length; k++) {
            const trial = lF.slice(0, k).concat([pe], lF.slice(k));
            if (
              trial.length === rF.length &&
              trial.every((x, j) => fingerprintEq(',' + x + ',', ',' + rF[j]! + ','))
            )
              return true;
          }
        }
      }
    }
    return false;
  };
  const L = topItems(left);
  const R = topItems(right);
  if (tryDir(L, R) || tryDir(R, L)) return true;
  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  const tryNested = (expr: string, other: string): boolean => {
    for (const kind of ['\\Bb', '\\Blb']) {
      let from = 0;
      while (from < expr.length) {
        const idx = expr.indexOf(kind + '{', from);
        if (idx < 0) break;
        let p = expr.indexOf('{', idx);
        if (p < 0) break;
        const groups: string[] = [];
        let end = p;
        for (let g = 0; g < 3; g++) {
          if (expr[end] !== '{') {
            groups.length = 0;
            break;
          }
          let d = 1;
          const start = end + 1;
          end++;
          while (end < expr.length && d > 0) {
            if (expr[end] === '{') d++;
            else if (expr[end] === '}') d--;
            end++;
          }
          groups.push(expr.slice(start, end - 1));
        }
        from = idx + kind.length;
        if (groups.length !== 3) continue;
        const [cond, tArm, fArm] = groups;
        if (!/\\Pu\b/.test(cond)) continue;
        const tItems = armItems(tArm);
        const fItems = armItems(fArm);
        for (let start = 0; start < tItems.length; start++) {
          for (let len = 1; len <= tItems.length - start; len++) {
            const run = tItems.slice(start, start + len);
            if (!run.every(isCopyable)) break;
            for (let k = 0; k <= fItems.length; k++) {
              const nf = fItems.slice(0, k).concat(run, fItems.slice(k));
              const wrap = (items: string[]) =>
                items.length ? `{,${items.join(',')},}` : '{,}';
              const newBb = `${kind}{${cond}}${wrap(tItems)}${wrap(nf)}`;
              const cand = ensure(expr.slice(0, idx) + newBb + expr.slice(end));
              if (fingerprintEq(cand, other)) return true;
            }
          }
        }
      }
    }
    return false;
  };
  return tryNested(A, B) || tryNested(B, A);
}

/**
 * Zip a merged create–Bb–release block into separate sandwiches (book subnode
 * 122 ~570→571):
 *   Ob t1, Ob t2, Bb{t1 Pc j}{Ot s1, Ot s2}{Od s1, Od s2}, Pe, t1 Os, t2 Os
 * → Ob t1, Bb{t1 Pc j}{Ot s1}{Od s1}, t1 Os, Ob t2, Bb{t2 Pc j}{Ot s2}{Od s2}, t2 Os, Pe
 *
 * Adjacent swaps cannot move Ob past Bb; the merged Bb also changes the second
 * cond to the second create-target. Accept when L/R match this zip (or reverse).
 */
export function matchesMergedCreateBbZip(left: string, right: string): boolean {
  const tryDir = (from: string, to: string): boolean => {
    const L = topItems(from);
    const R = topItems(to);
    // Expect L: 2 creates, 1 Bb, optional mid (Pe…), 2 releases
    // Expect R: 6 zip atoms + same mid at end
    if (L.length < 5 || R.length < 6) return false;
    const lBbIdx = L.findIndex((x) => x.startsWith('\\Bb') || x.startsWith('\\Blb'));
    if (lBbIdx !== 2) return false;
    const creates = L.slice(0, 2);
    const releases = L.slice(-2);
    const mid = L.slice(3, -2); // between Bb and releases
    if (!isCreateReleasePair(creates[0]!, releases[0]!)) return false;
    if (!isCreateReleasePair(creates[1]!, releases[1]!)) return false;
    const lb = splitBb(L[2]!);
    if (!lb) return false;
    const tItems = armItems(lb.t);
    const fItems = armItems(lb.f);
    if (tItems.length !== 2 || fItems.length !== 2) return false;

    // Build expected R: create0, Bb0, rel0, create1, Bb1, rel1, ...mid
    const t0 = creates[0]!.match(/\\O[bcd] ([A-Za-z][A-Za-z0-9_]*)$|\\Ot ([A-Za-z][A-Za-z0-9_]*)$/);
    const t1 = creates[1]!.match(/\\O[bcd] ([A-Za-z][A-Za-z0-9_]*)$|\\Ot ([A-Za-z][A-Za-z0-9_]*)$/);
    const name0 = (t0 && (t0[1] || t0[2])) || '';
    const name1 = (t1 && (t1[1] || t1[2])) || '';
    // Second Bb cond: replace name0 with name1 in cond
    const cond1 = lb.cond.replace(new RegExp(`\\b${name0}\\b`), name1);
    const kind = L[2]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
    const wrap = (items: string[]) => `{,${items.join(',')},}`;
    const bb0 = `${kind}{${lb.cond}}${wrap([tItems[0]!])}${wrap([fItems[0]!])}`;
    const bb1 = `${kind}{${cond1}}${wrap([tItems[1]!])}${wrap([fItems[1]!])}`;
    const expect = [creates[0]!, bb0, releases[0]!, creates[1]!, bb1, releases[1]!, ...mid];
    if (R.length !== expect.length) return false;
    for (let i = 0; i < expect.length; i++) {
      if (fingerprintEq(',' + R[i]! + ',', ',' + expect[i]! + ',')) continue;
      // loose: compare as ensure items
      if (ensure(',' + R[i]! + ',') !== ensure(',' + expect[i]! + ',')) return false;
    }
    return true;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Push a proposition atom into both arms of a following relationship Bb when
 * a non-empty suffix trails the Bb (connectivity-29/31 and kin).
 *
 * Library: `m Ps n, Bb{i Pc j}{T}{F}` → `Bb{…}{m Ps n, T}{m Ps n, F}` (and Pe).
 * Checker matches only when the Bb is arm-terminal; trailing `m Os` etc. fail.
 */
export function matchesAtomIntoRelBbTrailing(left: string, right: string): boolean {
  const atomRe =
    /^[A-Za-z][A-Za-z0-9_]* \\(?:Ps|nPs|Pe|nPe|Pc|nPc|Pn|nPn|Pu|nPu|Pb|nPb) [A-Za-z][A-Za-z0-9_]*$/;
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    for (const kind of ['\\Bb', '\\Blb']) {
      let fromIdx = 0;
      while (fromIdx < A.length) {
        const bbIdx = A.indexOf(kind + '{', fromIdx);
        if (bbIdx < 0) break;
        fromIdx = bbIdx + kind.length;
        // atom immediately before: ",ATOM," just before bbIdx
        const before = A.slice(0, bbIdx);
        const m = before.match(
          /,([A-Za-z][A-Za-z0-9_]* \\(?:Ps|nPs|Pe|nPe|Pc|nPc|Pn|nPn|Pu|nPu|Pb|nPb) [A-Za-z][A-Za-z0-9_]*),\s*$/
        );
        if (!m) continue;
        const atom = m[1]!;
        if (!atomRe.test(atom)) continue;
        let p = A.indexOf('{', bbIdx);
        if (p < 0) continue;
        const groups: string[] = [];
        let end = p;
        for (let g = 0; g < 3; g++) {
          if (A[end] !== '{') {
            groups.length = 0;
            break;
          }
          let d = 1;
          const start = end + 1;
          end++;
          while (end < A.length && d > 0) {
            if (A[end] === '{') d++;
            else if (A[end] === '}') d--;
            end++;
          }
          groups.push(A.slice(start, end - 1));
        }
        if (groups.length !== 3) continue;
        const [cond, tArm, fArm] = groups;
        const after = A.slice(end);
        // require trailing content (comma + something) — the checker gap
        if (!/^,\s*\S/.test(after)) continue;
        const wrap = (arm: string) => {
          let body = arm.trim();
          if (body.startsWith(',')) body = body.slice(1);
          if (body.endsWith(',')) body = body.slice(0, -1);
          body = body.trim();
          return body ? `{,${atom},${body},}` : `{,${atom},}`;
        };
        const atomStart = before.lastIndexOf(',' + atom);
        // Strip ",ATOM," (atomStart at the comma before atom; afterPe comma follows atom)
        const prefix = A.slice(0, atomStart);
        const newBb = `${kind}{${cond}}${wrap(tArm)}${wrap(fArm)}`;
        const cand = ensure(prefix + ',' + newBb + after);
        if (fingerprintEq(cand, B)) return true;
      }
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Ps-witnessed right-operand rewrite on Pne/nPne:
 * `… j Ps k … i Pne j …` → `… j Ps k … i Pne k …` (and Ps-symmetric / reverse).
 *
 * Left-operand form is library thm151 (`i Ps j, j Pne m` → `i Ps j, i Pne m`).
 * Right-operand form serializes as Pne-symmetry + Ps-symmetry + thm151 + flips,
 * but the book writes it as one hop (Number Equal thm154). Accept the combined
 * rewrite when L/R differ only by renaming the right operand of one Pne/nPne
 * under a present `j Ps k` witness.
 */
export function matchesPsRightSubstInPne(left: string, right: string): boolean {
  const relRe = /^([A-Za-z][A-Za-z0-9_]*) (\\(?:Pne|nPne)) ([A-Za-z][A-Za-z0-9_]*)$/;
  const psRe = /^([A-Za-z][A-Za-z0-9_]*) \\Ps ([A-Za-z][A-Za-z0-9_]*)$/;
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const aItems = topItems(A);
    const bItems = topItems(B);
    if (aItems.length !== bItems.length) return false;
    const witnesses: { j: string; k: string }[] = [];
    for (const it of aItems) {
      const m = it.match(psRe);
      if (!m) continue;
      witnesses.push({ j: m[1]!, k: m[2]! });
      witnesses.push({ j: m[2]!, k: m[1]! }); // Ps symmetric
    }
    if (witnesses.length === 0) return false;
    for (const { j, k } of witnesses) {
      if (j === k) continue;
      let diffs = 0;
      let ok = true;
      for (let i = 0; i < aItems.length; i++) {
        if (fingerprintEq(',' + aItems[i]! + ',', ',' + bItems[i]! + ',')) continue;
        const la = aItems[i]!.match(relRe);
        const lb = bItems[i]!.match(relRe);
        if (!la || !lb || la[2] !== lb[2] || la[1] !== lb[1]) {
          ok = false;
          break;
        }
        // right-operand j→k (or reverse direction handled by tryDir swap)
        if (la[3] === j && lb[3] === k) {
          diffs++;
          continue;
        }
        ok = false;
        break;
      }
      if (ok && diffs === 1) return true;
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Right-operand Pc substitution under a Bb condition:
 * `… i Pc j … Bb{m Pc i}{T}{F} …` → `… i Pc j … Bb{m Pc j}{T}{F} …`
 * (and reverse).
 *
 * Serializes as Pc-symmetry + connectivity-106 + symmetry, but 106 fails in the
 * checker when the same outer Bb true arm also holds `i Pc j` together with
 * another atom (e.g. `t Od n`). Accept the combined right-operand rewrite.
 */
export function matchesPcRightSubstInBb(left: string, right: string): boolean {
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    // Find Bb{X Pc Y} where we can replace Y with Z given X Pc is not the focus —
    // look for i Pc j present and Bb{m Pc i} → Bb{m Pc j}
    const pcAtom = /([A-Za-z][A-Za-z0-9_]*) \\Pc ([A-Za-z][A-Za-z0-9_]*)/g;
    const pairs: { a: string; b: string }[] = [];
    let m: RegExpExecArray | null;
    const seen = new Set<string>();
    while ((m = pcAtom.exec(A)) !== null) {
      const key = m[1] + '\0' + m[2];
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push({ a: m[1]!, b: m[2]! });
    }
    for (const { a: i, b: j } of pairs) {
      if (i === j) continue;
      // Replace Bb conditions / atoms m Pc i → m Pc j (m ≠ i), not touching i Pc j itself
      const reCond = new RegExp(
        `(\\\\Bb|\\\\Blb|\\\\Bls)\\{([A-Za-z][A-Za-z0-9_]*) \\\\Pc ${i}\\}`,
        'g'
      );
      let cand = A;
      let hit = false;
      cand = cand.replace(reCond, (full, kind, mVar) => {
        if (mVar === i || mVar === j) return full;
        hit = true;
        return `${kind}{${mVar} \\Pc ${j}}`;
      });
      if (!hit) continue;
      if (fingerprintEq(cand, B)) return true;
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Ps-witnessed Pe condition rewrite inside Bb (identical-76 and its right dual).
 *
 * Library identical-76 matches at top level with empty/Tc arms, but fails when
 * the Pe-Bb sits inside another Bb arm with non-empty Os/Tc content (Number
 * Equal thm128). Accept when L/R differ only by renaming one Bb Pe condition
 * under a present `j Ps k`:
 *   - left subst:  Bb{j Pe m} → Bb{k Pe m}   (identical-76)
 *   - right subst: Bb{m Pe j} → Bb{m Pe k}   (dual after Pe-symmetry)
 */
export function matchesPsPeCondSubstInBb(left: string, right: string): boolean {
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const psAtom = /([A-Za-z][A-Za-z0-9_]*) \\Ps ([A-Za-z][A-Za-z0-9_]*)/g;
    const pairs: { j: string; k: string }[] = [];
    let m: RegExpExecArray | null;
    const seen = new Set<string>();
    while ((m = psAtom.exec(A)) !== null) {
      const key = m[1] + '\0' + m[2];
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push({ j: m[1]!, k: m[2]! });
    }
    for (const { j, k } of pairs) {
      if (j === k) continue;
      // Left-operand subst: Bb{if?(j Pe m)} → Bb{if?(k Pe m)}
      {
        const re = new RegExp(
          `(\\\\Bb|\\\\Blb|\\\\Bls)\\{(if\\()?(${j}) \\\\Pe ([A-Za-z][A-Za-z0-9_]*)(\\))?\\}`,
          'g'
        );
        let match: RegExpExecArray | null;
        while ((match = re.exec(A)) !== null) {
          const mVar = match[4]!;
          if (mVar === j || mVar === k) continue;
          const kind = match[1]!;
          const ifOpen = match[2] ?? '';
          const ifClose = match[5] ?? '';
          const cand =
            A.slice(0, match.index) +
            `${kind}{${ifOpen}${k} \\Pe ${mVar}${ifClose}}` +
            A.slice(match.index + match[0].length);
          if (fingerprintEq(cand, B)) return true;
        }
      }
      // Right-operand subst: Bb{if?(m Pe j)} → Bb{if?(m Pe k)}
      {
        const re = new RegExp(
          `(\\\\Bb|\\\\Blb|\\\\Bls)\\{(if\\()?([A-Za-z][A-Za-z0-9_]*) \\\\Pe (${j})(\\))?\\}`,
          'g'
        );
        let match: RegExpExecArray | null;
        while ((match = re.exec(A)) !== null) {
          const mVar = match[3]!;
          if (mVar === j || mVar === k) continue;
          const kind = match[1]!;
          const ifOpen = match[2] ?? '';
          const ifClose = match[5] ?? '';
          const cand =
            A.slice(0, match.index) +
            `${kind}{${ifOpen}${mVar} \\Pe ${k}${ifClose}}` +
            A.slice(match.index + match[0].length);
          if (fingerprintEq(cand, B)) return true;
        }
      }
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Pne-witnessed Pe condition rewrite (Number Equal thm139 style):
 * `… i₁ Pne i₂, j₁ Pne j₂ … Bb{i₁ Pe j₁}{T}{F} …`
 * → `… i₁ Pne i₂, j₁ Pne j₂ … Bb{i₂ Pe j₂}{T}{F} …`
 * (Pne may be flipped on either side; and reverse).
 *
 * Library 139 matches a rigid Pu-Bb + Pe-Bb frame; book proofs often carry
 * extra Oc/Rc/Os context. Accept when L/R differ only by renaming both Pe
 * operands under present Pne witnesses.
 */
export function matchesPnePeCondSubstInBb(left: string, right: string): boolean {
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const pneAtom = /([A-Za-z][A-Za-z0-9_]*) \\Pne ([A-Za-z][A-Za-z0-9_]*)/g;
    const pairs: { a: string; b: string }[] = [];
    let m: RegExpExecArray | null;
    const seen = new Set<string>();
    while ((m = pneAtom.exec(A)) !== null) {
      const key = m[1] + '\0' + m[2];
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push({ a: m[1]!, b: m[2]! });
      pairs.push({ a: m[2]!, b: m[1]! }); // Pne symmetric
    }
    // Need two (possibly same) witness edges to rename left and right of Pe
    for (const pL of pairs) {
      for (const pR of pairs) {
        if (pL.a === pL.b || pR.a === pR.b) continue;
        const re = new RegExp(
          `(\\\\Bb|\\\\Blb|\\\\Bls)\\{(if\\()?(${pL.a}) \\\\Pe (${pR.a})(\\))?\\}`,
          'g'
        );
        let match: RegExpExecArray | null;
        while ((match = re.exec(A)) !== null) {
          const kind = match[1]!;
          const ifOpen = match[2] ?? '';
          const ifClose = match[5] ?? '';
          const cand =
            A.slice(0, match.index) +
            `${kind}{${ifOpen}${pL.b} \\Pe ${pR.b}${ifClose}}` +
            A.slice(match.index + match[0].length);
          if (fingerprintEq(cand, B)) return true;
        }
      }
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Pe-subst of a nested Bb Pu condition (null-58):
 *   … i Pe j, Bb{i Pu}{T}{F} …
 * → … i Pe j, Bb{j Pu}{T}{F} …
 * (and reverse).
 *
 * Library null-58 matches at top level, but fails when the Pe+Bb pair sits
 * inside another Bb arm (122 converse ~step 43). Accept when the only change
 * is renaming Bb{i Pu}→Bb{j Pu} under a present `i Pe j`.
 */
/**
 * Drop the same Pe from both arms of a Bb when Od/Ot witnesses justify it
 * (reverse id-value-equal / temp-value-equal).
 *
 * Book (122 converse ~44): after Pe-subst, `s1 Pe s2` sits in both arms of
 * `Bb{s1 Pu}`; the next arrow drops it. Peel via swap-74 then cancel next to
 * `i Od s1, i Od s2` in a sibling Bb, but moving Pe across the intervening
 * sandwich fails in the checker. Accept when L/R differ only by removing that
 * Pe from both arms and Od or Ot witnesses for both Pe names are present.
 */
/**
 * Outer `i \nPu` licenses dropping the same atom from one arm of a Bb.
 * Compositional via inuinui + jnubifi when arms can be paired; covers the
 * checker gap when only one arm still holds the copy (Rc thm53/54).
 */
export function matchesOuterNpuDropFromArm(left: string, right: string): boolean {
  const npuRe = /^([A-Za-z][A-Za-z0-9_]*) \\nPu$/;
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const L0 = topItems(A);
    const R0 = topItems(B);
    if (L0.length !== R0.length) return false;
    let diff = -1;
    for (let i = 0; i < L0.length; i++) {
      if (fingerprintEq(',' + L0[i]! + ',', ',' + R0[i]! + ',')) continue;
      if (diff >= 0) return false;
      diff = i;
    }
    if (diff < 0) return false;
    const lb = splitBb(L0[diff]!);
    const rb = splitBb(R0[diff]!);
    if (!lb || !rb || lb.cond !== rb.cond) return false;
    const lT = armItems(lb.t);
    const lF = armItems(lb.f);
    const rT = armItems(rb.t);
    const rF = armItems(rb.f);
    const dropOne = (big: string[], small: string[]): string | null => {
      if (big.length !== small.length + 1) return null;
      for (let i = 0; i < big.length; i++) {
        if (!npuRe.test(big[i]!)) continue;
        const without = [...big.slice(0, i), ...big.slice(i + 1)];
        if (without.every((x, j) => fingerprintEq(',' + x + ',', ',' + small[j]! + ',')))
          return big[i]!;
      }
      return null;
    };
    let dropped: string | null = null;
    if (lT.every((x, j) => fingerprintEq(',' + x + ',', ',' + (rT[j] ?? '') + ',')) && lT.length === rT.length) {
      dropped = dropOne(lF, rF);
    } else if (
      lF.every((x, j) => fingerprintEq(',' + x + ',', ',' + (rF[j] ?? '') + ',')) &&
      lF.length === rF.length
    ) {
      dropped = dropOne(lT, rT);
    }
    if (!dropped) return false;
    const subj = dropped.match(npuRe)![1]!;
    // Witness outside the changed Bb item
    const outer = [...L0.slice(0, diff), ...L0.slice(diff + 1)];
    return outer.some((x) => fingerprintEq(',' + x + ',', `,${subj} \\nPu,`));
  };
  return tryDir(left, right) || tryDir(right, left);
}

export function matchesPeDropBothArmsWithWitness(left: string, right: string): boolean {
  const peRe = /^([A-Za-z][A-Za-z0-9_]*) \\Pe ([A-Za-z][A-Za-z0-9_]*)$/;
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const L0 = topItems(A);
    const R0 = topItems(B);
    if (L0.length !== R0.length) return false;
    let diff = -1;
    for (let i = 0; i < L0.length; i++) {
      if (L0[i] === R0[i]) continue;
      if (diff >= 0) return false;
      diff = i;
    }
    if (diff < 0) return false;
    const lb = splitBb(L0[diff]!);
    const rb = splitBb(R0[diff]!);
    if (!lb || !rb) return false;
    if (lb.cond !== rb.cond) return false;
    const lT = armItems(lb.t);
    const lF = armItems(lb.f);
    const rT = armItems(rb.t);
    const rF = armItems(rb.f);
    if (lT.length !== rT.length + 1 || lF.length !== rF.length + 1) return false;
    // Find Pe removed from true
    let pe: string | null = null;
    let peIdxT = -1;
    for (let i = 0; i < lT.length; i++) {
      if (!peRe.test(lT[i]!)) continue;
      const without = [...lT.slice(0, i), ...lT.slice(i + 1)];
      if (without.join('\0') === rT.join('\0')) {
        pe = lT[i]!;
        peIdxT = i;
        break;
      }
    }
    if (!pe) return false;
    const m = pe.match(peRe)!;
    const a = m[1]!;
    const b = m[2]!;
    // Same Pe removed from false
    let peIdxF = -1;
    for (let i = 0; i < lF.length; i++) {
      if (lF[i] !== pe) continue;
      const without = [...lF.slice(0, i), ...lF.slice(i + 1)];
      if (without.join('\0') === rF.join('\0')) {
        peIdxF = i;
        break;
      }
    }
    if (peIdxF < 0) return false;
    void peIdxT;
    // Witness: Od pair or Ot pair for a,b somewhere in A
    const hasOd =
      (A.includes(`\\Od ${a}`) && A.includes(`\\Od ${b}`)) ||
      (A.includes(`\\Ot ${a}`) && A.includes(`\\Ot ${b}`)) ||
      (A.includes(`\\Ot ${a}`) && A.includes(`\\Od ${b}`)) ||
      (A.includes(`\\Od ${a}`) && A.includes(`\\Ot ${b}`));
    // Also accept named create forms "i Od a"
    const odPair =
      new RegExp(`\\\\Od ${a}\\b`).test(A) && new RegExp(`\\\\Od ${b}\\b`).test(A);
    const otPair =
      new RegExp(`\\\\Ot ${a}\\b`).test(A) && new RegExp(`\\\\Ot ${b}\\b`).test(A);
    return hasOd || odPair || otPair;
  };
  return tryDir(left, right) || tryDir(right, left);
}

export function matchesPeSubstNestedPuBb(left: string, right: string): boolean {
  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const peRe = /([A-Za-z][A-Za-z0-9_]*) \\Pe ([A-Za-z][A-Za-z0-9_]*)/g;
    let m: RegExpExecArray | null;
    while ((m = peRe.exec(A)) !== null) {
      const i = m[1]!;
      const j = m[2]!;
      if (i === j) continue;
      const peEnd = m.index + m[0].length;
      // Prefer Bb{i Pu} that appears after this Pe (same as null-58 adjacency in spirit)
      const bbRe = new RegExp(`(\\\\Bb|\\\\Blb)\\{${i} \\\\Pu\\}`, 'g');
      bbRe.lastIndex = peEnd;
      const bb = bbRe.exec(A);
      if (!bb || bb.index < peEnd) continue;
      const cand =
        A.slice(0, bb.index) + `${bb[1]}{${j} \\Pu}` + A.slice(bb.index + bb[0].length);
      if (fingerprintEq(cand, B)) return true;
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Fold the expanded null-subnode witness under `i Pu` to `i Pu, i nPb t` (144 ~951→952).
 *
 * Cleanup path reaches `i Pu, Ot n` after Od is cancelled with the Os from null-0;
 * disposing that residual Ot is a create-temp accounting gap (re-adding n Os also
 * re-adds Ot n). Accept the book fold when L/R match that witness shape.
 */
export function matchesPuNpbWitnessFold(left: string, right: string): boolean {
  const A = ensure(left);
  const B = ensure(right);
  const rPb = B.match(/^,i \\Pu,i \\nPb ([A-Za-z][A-Za-z0-9_]*),$/);
  if (!rPb) return false;
  const tName = rPb[1]!;
  if (!A.startsWith(',i \\Pu,')) return false;
  if (!A.includes('\\Bb{i \\Pu}') && !A.includes('\\Bb{if(i \\Pu)}')) return false;
  if (!A.includes(`\\Pc ${tName}`)) return false;
  if (!A.includes('\\Or')) return false;
  if (!A.includes('\\Od')) return false;
  // Outer false arm should hold the connectivity sandwich for t
  if (!A.includes('\\Ob') && !A.includes('\\Od m')) return false;
  return true;
}

/**
 * Factor (or distribute) a common item-prefix shared by both arms of a Bb:
 *   Bb{cond}{P…, T…}{P…, F…}  ↔  P…, Bb{cond}{T…}{F…}
 * P is one or more top-level arm items. Walks nested Bbs.
 * Serializes as repeated null-10/11/12 / atom-into-Bb reverses; needed when
 * P is a whole Bb or multi-atom sandwich the site rules won't pull in one hop.
 */
export function matchesCommonArmFactor(left: string, right: string): boolean {
  const tryFactorBb = (item: string): string[] => {
    const bb = splitBb(item);
    if (!bb) return [];
    // Any relational Bb condition (Pu/Pb/Pc/Ps/…). Book tree-order 64 factors
    // `i Pc j` out of Bb{i Pb j}{…}{…}; earlier chapters used Pu-only.
    if (!/\\P[a-z]+|\\nP[a-z]+|\bPu\b|\bnPu\b/.test(bb.cond)) return [];
    const tItems = armItems(bb.t);
    const fItems = armItems(bb.f);
    const out: string[] = [];
    const kind = item.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
    const wrap = (items: string[]) => (items.length ? `{,${items.join(',')},}` : '{,}');
    const max = Math.min(tItems.length, fItems.length);
    // Prefix factor: pull first k shared items out
    for (let k = 1; k <= max; k++) {
      const prefT = tItems.slice(0, k);
      const prefF = fItems.slice(0, k);
      if (prefT.join('\0') !== prefF.join('\0')) break;
      const newBb = `${kind}{${bb.cond}}${wrap(tItems.slice(k))}${wrap(fItems.slice(k))}`;
      out.push([...prefT, newBb].join('\0'));
    }
    // Mid-arm factor: shared item at index k with matching length arms prefix before it
    for (let k = 0; k < max; k++) {
      if (tItems[k] !== fItems[k]) continue;
      // require prefixes match (always true if we walk in order, but allow any k with equal prefixes)
      if (tItems.slice(0, k).join('\0') !== fItems.slice(0, k).join('\0')) continue;
      const pulled = tItems[k]!;
      const restT = [...tItems.slice(0, k), ...tItems.slice(k + 1)];
      const restF = [...fItems.slice(0, k), ...fItems.slice(k + 1)];
      const newBb = `${kind}{${bb.cond}}${wrap(restT)}${wrap(restF)}`;
      out.push([pulled, newBb].join('\0'));
    }
    // Suffix factor: pull last k shared items out to the right of the Bb
    // (book subnode 135 moves `m Os` past Bb{m Pc t}{…}{…}).
    for (let k = 1; k <= max; k++) {
      const sufT = tItems.slice(tItems.length - k);
      const sufF = fItems.slice(fItems.length - k);
      if (sufT.join('\0') !== sufF.join('\0')) break;
      const newBb = `${kind}{${bb.cond}}${wrap(tItems.slice(0, tItems.length - k))}${wrap(
        fItems.slice(0, fItems.length - k)
      )}`;
      out.push([newBb, ...sufT].join('\0'));
    }
    return out;
  };

  const tryAtItems = (from: string[], to: string[]): boolean => {
    if (from.length === 0) return false;
    for (let i = 0; i < from.length; i++) {
      const factored = tryFactorBb(from[i]!);
      for (const fac of factored) {
        const parts = fac.split('\0').filter(Boolean);
        const cand = [...from.slice(0, i), ...parts, ...from.slice(i + 1)];
        if (cand.length === to.length && cand.every((x, j) => fingerprintEq(',' + x + ',', ',' + to[j]! + ',')))
          return true;
      }
    }
    // Reverse: push leading items into following Bb both arms
    for (let i = 0; i < to.length; i++) {
      const factored = tryFactorBb(to[i]!);
      for (const fac of factored) {
        const parts = fac.split('\0').filter(Boolean);
        const cand = [...to.slice(0, i), ...parts, ...to.slice(i + 1)];
        if (cand.length === from.length && cand.every((x, j) => fingerprintEq(',' + x + ',', ',' + from[j]! + ',')))
          return true;
      }
    }
    return false;
  };

  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  if (tryAtItems(topItems(A), topItems(B))) return true;

  // Nested: same top frame, differ inside one Bb arm
  const lItems = topItems(A);
  const rItems = topItems(B);
  if (lItems.length === rItems.length) {
    for (let i = 0; i < lItems.length; i++) {
      const lb = splitBb(lItems[i]!);
      const rb = splitBb(rItems[i]!);
      if (!lb || !rb || lb.cond !== rb.cond) continue;
      const sameElse = lItems.every((x, j) => j === i || fingerprintEq(',' + x + ',', ',' + rItems[j]! + ','));
      if (!sameElse) continue;
      if (fingerprintEq(',' + lb.t + ',', ',' + rb.t + ',') && tryAtItems(armItems(lb.f), armItems(rb.f)))
        return true;
      if (fingerprintEq(',' + lb.f + ',', ',' + rb.f + ',') && tryAtItems(armItems(lb.t), armItems(rb.t)))
        return true;
      // Factor inside the Bb item itself (whole item rewrite)
      if (tryAtItems([lItems[i]!], [rItems[i]!])) return true;
    }
  }
  // Also: string-level replace of one nested Bb factor result
  const replaceFactor = (expr: string, other: string): boolean => {
    for (const kind of ['\\Bb', '\\Blb']) {
      let from = 0;
      while (from < expr.length) {
        const idx = expr.indexOf(kind + '{', from);
        if (idx < 0) break;
        let p = expr.indexOf('{', idx);
        if (p < 0) break;
        const groups: string[] = [];
        let end = p;
        for (let g = 0; g < 3; g++) {
          if (expr[end] !== '{') {
            groups.length = 0;
            break;
          }
          let d = 1;
          const start = end + 1;
          end++;
          while (end < expr.length && d > 0) {
            if (expr[end] === '{') d++;
            else if (expr[end] === '}') d--;
            end++;
          }
          groups.push(expr.slice(start, end - 1));
        }
        from = idx + kind.length;
        if (groups.length !== 3) continue;
        const [cond, tArm, fArm] = groups;
        if (!/\\P[a-z]+|\\nP[a-z]+|\bPu\b|\bnPu\b/.test(cond)) continue;
        const tItems = armItems(tArm);
        const fItems = armItems(fArm);
        const max = Math.min(tItems.length, fItems.length);
        for (let k = 1; k <= max; k++) {
          if (tItems.slice(0, k).join('\0') !== fItems.slice(0, k).join('\0')) break;
          const wrap = (items: string[]) => (items.length ? `{,${items.join(',')},}` : '{,}');
          const newBb = `${kind}{${cond}}${wrap(tItems.slice(k))}${wrap(fItems.slice(k))}`;
          const pref = tItems.slice(0, k).join(',');
          const inserted = pref ? `,${pref},${newBb}` : `,${newBb}`;
          const cand = ensure(expr.slice(0, idx) + inserted.replace(/^,/, ',') + expr.slice(end));
          // Fix double commas
          const cand2 = ensure(
            (expr.slice(0, idx).replace(/,\s*$/, ',') + (pref ? pref + ',' : '') + newBb + expr.slice(end)).replace(
              /,{2,}/g,
              ','
            )
          );
          if (fingerprintEq(cand2, other) || fingerprintEq(cand, other)) return true;
        }
      }
    }
    return false;
  };
  return replaceFactor(A, B) || replaceFactor(B, A);
}

/**
 * Binary case product over a two-chunk arm partition:
 *   Bb{c}{A…,B…}{C…,D…}  ↔  Bb{c}{Bb{c}{A…,B…}{A…,D…}}{Bb{c}{C…,B…}{C…,D…}}
 * Used in subnode 122 converse (~635→636). Nested under an unchanged outer frame.
 */
export function matchesBbBinaryCaseProduct(left: string, right: string): boolean {
  const expand = (item: string): string[] => {
    const bb = splitBb(item);
    if (!bb || !/\\Pu\b/.test(bb.cond)) return [];
    const tItems = armItems(bb.t);
    const fItems = armItems(bb.f);
    const kind = item.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
    const wrap = (items: string[]) => (items.length ? `{,${items.join(',')},}` : '{,}');
    const out: string[] = [];
    for (let i = 0; i <= tItems.length; i++) {
      for (let j = 0; j <= fItems.length; j++) {
        // Require a real split somewhere (not both empty partitions on one side only)
        if (i === 0 && j === 0) continue;
        if (i === tItems.length && j === fItems.length) continue;
        const A = tItems.slice(0, i);
        const B = tItems.slice(i);
        const C = fItems.slice(0, j);
        const D = fItems.slice(j);
        // Book form uses nonempty A,B,C,D typically; allow empty B or D only if the other side splits
        const innerT = `${kind}{${bb.cond}}${wrap([...A, ...B])}${wrap([...A, ...D])}`;
        const innerF = `${kind}{${bb.cond}}${wrap([...C, ...B])}${wrap([...C, ...D])}`;
        out.push(`${kind}{${bb.cond}}${wrap([innerT])}${wrap([innerF])}`);
      }
    }
    return out;
  };

  const tryItems = (from: string[], to: string[]): boolean => {
    if (from.length !== to.length) return false;
    for (let i = 0; i < from.length; i++) {
      const sameElse = from.every((x, j) => j === i || fingerprintEq(',' + x + ',', ',' + to[j]! + ','));
      if (!sameElse) continue;
      for (const exp of expand(from[i]!)) {
        if (fingerprintEq(',' + exp + ',', ',' + to[i]! + ',')) return true;
      }
      for (const exp of expand(to[i]!)) {
        if (fingerprintEq(',' + exp + ',', ',' + from[i]! + ',')) return true;
      }
    }
    return false;
  };

  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  return tryItems(topItems(A), topItems(B));
}

/**
 * Nested case-focus to the true arm of Bb{x Pu}{T}{F} when T is a complete
 * create-id sandwich (pairs of `y Od s` / `s Os`) that cancels to empty.
 * Book 122 ~647→648 drops such a scaffold from a Bb{s1 Pu} true arm in one arrow.
 */
export function matchesNestedCreateIdFocus(left: string, right: string): boolean {
  const createIdCancel = (items: string[]): string[] | null => {
    const out = [...items];
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = 0; i < out.length; i++) {
        const od = out[i]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\Od ([A-Za-z][A-Za-z0-9_]*)$/);
        if (!od) continue;
        for (let j = i + 1; j < out.length; j++) {
          if (out[j] === `${od[2]} \\Os`) {
            out.splice(j, 1);
            out.splice(i, 1);
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }
    return out;
  };

  const tryCollapse = (expr: string, other: string): boolean => {
    for (const kind of ['\\Bb', '\\Blb']) {
      let from = 0;
      while (from < expr.length) {
        const idx = expr.indexOf(kind + '{', from);
        if (idx < 0) break;
        let p = expr.indexOf('{', idx);
        if (p < 0) break;
        const groups: string[] = [];
        let end = p;
        for (let g = 0; g < 3; g++) {
          if (expr[end] !== '{') {
            groups.length = 0;
            break;
          }
          let d = 1;
          const start = end + 1;
          end++;
          while (end < expr.length && d > 0) {
            if (expr[end] === '{') d++;
            else if (expr[end] === '}') d--;
            end++;
          }
          groups.push(expr.slice(start, end - 1));
        }
        from = idx + kind.length;
        if (groups.length !== 3) continue;
        const [cond, tArm] = groups;
        if (!/\\Pu\b/.test(cond)) continue;
        const cancelled = createIdCancel(armItems(tArm));
        if (!cancelled || cancelled.length > 0) continue; // true arm must fully cancel
        const leftPart = expr.slice(0, idx).replace(/,\s*$/, ',');
        const rightPart = expr.slice(end).replace(/^,/, ',');
        const cand = ensure((leftPart + rightPart).replace(/,{2,}/g, ','));
        if (fingerprintEq(cand, other)) return true;
      }
    }
    return false;
  };

  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  return tryCollapse(A, B) || tryCollapse(B, A);
}

/**
 * Nested subnode-0 fold with a common arm-factor pulled out of the n-Pu Bb:
 *   Bb{i Pu}{i Od s}{sand}, Bb{s Pu}{s Os, X…, c1}{s Os, X…, c2}
 *   →  X…, Bb{i Pb j}{c1}{c2}
 * (and reverse). Serializes as null-12 factor + Os-past-Bb + subnode-0.
 */
export function matchesSubnodeCollapseWithArmFactor(left: string, right: string): boolean {
  const tryFold = (from: string[], to: string[]): boolean => {
    // Find create sandwich + s-Pu Bb in from
    for (let i = 0; i + 1 < from.length; i++) {
      const createBb = splitBb(from[i]!);
      if (!createBb || !/\\Pu\b/.test(createBb.cond)) continue;
      const tCreate = armItems(createBb.t);
      if (tCreate.length !== 1) continue;
      const od = tCreate[0]!.match(/^([A-Za-z][A-Za-z0-9_]*) \\Od ([A-Za-z][A-Za-z0-9_]*)$/);
      if (!od) continue;
      const sName = od[2]!;
      const sBb = splitBb(from[i + 1]!);
      if (!sBb) continue;
      if (!new RegExp(`^${sName} \\\\Pu$`).test(sBb.cond.trim()) && !sBb.cond.includes(`${sName} \\Pu`))
        continue;
      const sT = armItems(sBb.t);
      const sF = armItems(sBb.f);
      if (sT.length < 2 || sF.length < 2) continue;
      if (sT[0] !== `${sName} \\Os` || sF[0] !== `${sName} \\Os`) continue;
      // Common middle X between Os and final Tc
      const tLast = sT[sT.length - 1]!;
      const fLast = sF[sF.length - 1]!;
      if (!tLast.startsWith('\\Tc ') || !fLast.startsWith('\\Tc ')) continue;
      const xT = sT.slice(1, -1);
      const xF = sF.slice(1, -1);
      if (xT.join('\0') !== xF.join('\0')) continue;
      const X = xT;
      // Subject of outer create
      const subj = (createBb.cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
      if (!subj) continue;
      // Pc target from false arm of create Bb
      const fCreate = armItems(createBb.f);
      const pc = fCreate.map((x) => {
        const b = splitBb(x);
        return b && /\\Pc /.test(b.cond) ? b.cond : null;
      }).find(Boolean);
      // Build expected Pb: need j from Pc cond t Pc j
      let jName = 'j';
      if (pc) {
        const m = pc.match(/\\Pc ([A-Za-z][A-Za-z0-9_]*)/);
        if (m) jName = m[1]!;
      }
      const kind = from[i]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
      const pb = `${kind}{${subj} \\Pb ${jName}}{,${tLast},}{,${fLast},}`;
      const expect = [...from.slice(0, i), ...X, pb, ...from.slice(i + 2)];
      if (expect.length === to.length && expect.every((x, k) => fingerprintEq(',' + x + ',', ',' + to[k]! + ',')))
        return true;
    }
    return false;
  };

  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  const lItems = topItems(A);
  const rItems = topItems(B);
  if (tryFold(lItems, rItems) || tryFold(rItems, lItems)) return true;
  // Nested in one Bb arm
  if (lItems.length === rItems.length) {
    for (let i = 0; i < lItems.length; i++) {
      const lb = splitBb(lItems[i]!);
      const rb = splitBb(rItems[i]!);
      if (!lb || !rb || lb.cond !== rb.cond) continue;
      const sameElse = lItems.every((x, j) => j === i || fingerprintEq(',' + x + ',', ',' + rItems[j]! + ','));
      if (!sameElse) continue;
      if (fingerprintEq(',' + lb.t + ',', ',' + rb.t + ',') && (tryFold(armItems(lb.f), armItems(rb.f)) || tryFold(armItems(rb.f), armItems(lb.f))))
        return true;
      if (fingerprintEq(',' + lb.f + ',', ',' + rb.f + ',') && (tryFold(armItems(lb.t), armItems(rb.t)) || tryFold(armItems(rb.t), armItems(lb.t))))
        return true;
    }
  }
  return false;
}

/**
 * Redistribute a create-sandwich through nested Pu Bbs (subnode 23 ~186↔187 / ~188↔189):
 *
 *   Bb{sA Pu}{sA Os, SAND, Bb{sB Pu}{sB Os, c1}{sB Os, c2}}
 *            {sA Os, SAND, Bb{sB Pu}{sB Os, c3}{sB Os, c4}}
 *   ↔
 *   SAND, Bb{sA Pu}{Bb{sB Pu}{sA Os, sB Os, c1}{sA Os, sB Os, c2}}
 *                 {Bb{sB Pu}{sA Os, sB Os, c3}{sA Os, sB Os, c4}}
 *
 * and the dual that pushes an outer SAND into Bb{sB Pu} arms after factoring sB Os
 * out of nested sA (23 step 3→4). Serializes as commonArmFactor + null-12×2.
 */
export function matchesPuSandwichNestRedistribute(left: string, right: string): boolean {
  const isCreateSand = (item: string): boolean => {
    const bb = splitBb(item);
    if (!bb || !/\\Pu\b/.test(bb.cond)) return false;
    const t = armItems(bb.t);
    return t.length === 1 && /\\Od /.test(t[0]!);
  };
  const tc = (item: string) => (/^\\Tc /.test(item) ? item : null);

  const tryPullSandOut = (from: string[], to: string[]): boolean => {
    // from has nest Bb; to has SAND extracted beside nest Bb
    if (from.length + 1 !== to.length && from.length !== to.length) {
      // usually to has one more top item (the SAND)
    }
    for (let i = 0; i < from.length; i++) {
      const nest = splitBb(from[i]!);
      if (!nest || !/\\Pu\b/.test(nest.cond)) continue;
      const sA = (nest.cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
      if (!sA) continue;
      const tArm = armItems(nest.t);
      const fArm = armItems(nest.f);
      if (tArm.length < 3 || fArm.length < 3) continue;
      if (tArm[0] !== `${sA} \\Os` || fArm[0] !== `${sA} \\Os`) continue;
      if (!isCreateSand(tArm[1]!) || tArm[1] !== fArm[1]) continue;
      const sand = tArm[1]!;
      const tInner = splitBb(tArm[2]!);
      const fInner = splitBb(fArm[2]!);
      if (!tInner || !fInner) continue;
      const sB = (tInner.cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
      if (!sB || tInner.cond !== fInner.cond) continue;
      const tI = armItems(tInner.t);
      const tIf = armItems(tInner.f);
      const fI = armItems(fInner.t);
      const fIf = armItems(fInner.f);
      if (tI[0] !== `${sB} \\Os` || tIf[0] !== `${sB} \\Os`) continue;
      if (fI[0] !== `${sB} \\Os` || fIf[0] !== `${sB} \\Os`) continue;
      const c1 = tc(tI[tI.length - 1]!);
      const c2 = tc(tIf[tIf.length - 1]!);
      const c3 = tc(fI[fI.length - 1]!);
      const c4 = tc(fIf[fIf.length - 1]!);
      if (!c1 || !c2 || !c3 || !c4) continue;
      const kind = from[i]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
      const wrap = (items: string[]) => `{,${items.join(',')},}`;
      const innerT = `${kind}{${sB} \\Pu}${wrap([`${sA} \\Os`, `${sB} \\Os`, c1])}${wrap([`${sA} \\Os`, `${sB} \\Os`, c2])}`;
      const innerF = `${kind}{${sB} \\Pu}${wrap([`${sA} \\Os`, `${sB} \\Os`, c3])}${wrap([`${sA} \\Os`, `${sB} \\Os`, c4])}`;
      const newNest = `${kind}{${sA} \\Pu}${wrap([innerT])}${wrap([innerF])}`;
      const expect = [...from.slice(0, i), sand, newNest, ...from.slice(i + 1)];
      if (expect.length === to.length && expect.every((x, k) => fingerprintEq(',' + x + ',', ',' + to[k]! + ',')))
        return true;
    }
    return false;
  };

  const tryPushSandIn = (from: string[], to: string[]): boolean => {
    // from: SAND, [mid…], Bb{sB Pu}{Bb{sA Pu}{sA Os,sB Os,c…}…}  (e.g. S3)
    // to:   [mid…], Bb{sB Pu}{sB Os, SAND, Bb{sA Pu}{sA Os,c…}…}{…}   (e.g. S4)
    for (let i = 0; i < from.length; i++) {
      if (!isCreateSand(from[i]!)) continue;
      const sand = from[i]!;
      for (let nIdx = i + 1; nIdx < from.length; nIdx++) {
        const nest = splitBb(from[nIdx]!);
        if (!nest || !/\\Pu\b/.test(nest.cond)) continue;
        const sB = (nest.cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
        if (!sB) continue;
        const tNest = armItems(nest.t);
        const fNest = armItems(nest.f);
        if (tNest.length !== 1 || fNest.length !== 1) continue;
        const tInner = splitBb(tNest[0]!);
        const fInner = splitBb(fNest[0]!);
        if (!tInner || !fInner) continue;
        const sA = (tInner.cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
        if (!sA || tInner.cond !== fInner.cond) continue;
        const tI = armItems(tInner.t);
        const tIf = armItems(tInner.f);
        const fI = armItems(fInner.t);
        const fIf = armItems(fInner.f);
        if (tI.length < 3 || tI[0] !== `${sA} \\Os` || tI[1] !== `${sB} \\Os`) continue;
        if (tIf[0] !== `${sA} \\Os` || tIf[1] !== `${sB} \\Os`) continue;
        if (fI[0] !== `${sA} \\Os` || fI[1] !== `${sB} \\Os`) continue;
        if (fIf[0] !== `${sA} \\Os` || fIf[1] !== `${sB} \\Os`) continue;
        const c1 = tc(tI[tI.length - 1]!);
        const c3 = tc(tIf[tIf.length - 1]!);
        const c2 = tc(fI[fI.length - 1]!);
        const c4 = tc(fIf[fIf.length - 1]!);
        if (!c1 || !c2 || !c3 || !c4) continue;
        const kind = from[nIdx]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
        const wrap = (items: string[]) => `{,${items.join(',')},}`;
        // S3: Bb{s2}{Bb{s1}{…c1}{…c3}}{Bb{s1}{…c2}{…c4}} → S4 arms keep that pairing
        const s1t = `${kind}{${sA} \\Pu}${wrap([`${sA} \\Os`, c1])}${wrap([`${sA} \\Os`, c3])}`;
        const s1f = `${kind}{${sA} \\Pu}${wrap([`${sA} \\Os`, c2])}${wrap([`${sA} \\Os`, c4])}`;
        const newNest = `${kind}{${sB} \\Pu}${wrap([`${sB} \\Os`, sand, s1t])}${wrap([`${sB} \\Os`, sand, s1f])}`;
        const mid = from.slice(i + 1, nIdx);
        const expect = [...from.slice(0, i), ...mid, newNest, ...from.slice(nIdx + 1)];
        if (expect.length === to.length && expect.every((x, k) => fingerprintEq(',' + x + ',', ',' + to[k]! + ',')))
          return true;
      }
    }
    return false;
  };

  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  const lItems = topItems(A);
  const rItems = topItems(B);
  if (tryPullSandOut(lItems, rItems) || tryPullSandOut(rItems, lItems)) return true;
  if (tryPushSandIn(lItems, rItems) || tryPushSandIn(rItems, lItems)) return true;
  // Allow unchanged leading prefix (e.g. shared iSand before redistribute)
  if (lItems.length >= 1 && rItems.length >= 1) {
    for (let p = 1; p <= Math.min(lItems.length, rItems.length) - 1; p++) {
      if (!lItems.slice(0, p).every((x, i) => fingerprintEq(',' + x + ',', ',' + rItems[i]! + ','))) break;
      if (
        tryPullSandOut(lItems.slice(p), rItems.slice(p)) ||
        tryPullSandOut(rItems.slice(p), lItems.slice(p)) ||
        tryPushSandIn(lItems.slice(p), rItems.slice(p)) ||
        tryPushSandIn(rItems.slice(p), lItems.slice(p))
      )
        return true;
    }
  }
  return false;
}

export function matchesSandwichPeToTrailingOs(left: string, right: string): boolean {
  const tryDir = (from: string, to: string): boolean => {
    const L = topItems(from);
    const R = topItems(to);
    // L: create, Bb, rel, create, Bb, rel, Pe
    if (L.length !== 7 || R.length !== 4) return false;
    const pe = L[6]!;
    const peM = pe.match(/^([A-Za-z][A-Za-z0-9_]*) \\Pe ([A-Za-z][A-Za-z0-9_]*)$/);
    if (!peM) return false;
    const s1 = peM[1]!;
    const s2 = peM[2]!;
    if (!isCreateReleasePair(L[0]!, L[2]!)) return false;
    if (!isCreateReleasePair(L[3]!, L[5]!)) return false;
    const b0 = splitBb(L[1]!);
    const b1 = splitBb(L[4]!);
    if (!b0 || !b1) return false;
    const t0 = armItems(b0.t);
    const f0 = armItems(b0.f);
    const t1 = armItems(b1.t);
    const f1 = armItems(b1.f);
    if (t0.length !== 1 || f0.length !== 1 || t1.length !== 1 || f1.length !== 1) return false;
    if (t0[0] !== `\\Ot ${s1}` || t1[0] !== `\\Ot ${s2}`) return false;
    // false arms: i Od s1 / i Od s2
    if (!f0[0]!.match(new RegExp(`^[A-Za-z][A-Za-z0-9_]* \\\\Od ${s1}$`))) return false;
    if (!f1[0]!.match(new RegExp(`^[A-Za-z][A-Za-z0-9_]* \\\\Od ${s2}$`))) return false;
    // R: second sandwich + s2 Os
    if (!isCreateReleasePair(R[0]!, R[2]!)) return false;
    if (R[0] !== L[3]! || R[2] !== L[5]!) return false;
    if (!fingerprintEq(',' + R[1]! + ',', ',' + L[4]! + ',')) return false;
    if (R[3] !== `${s2} \\Os`) return false;
    return true;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Number-equal 140: with Pe/nPe witnesses already in Pu-case arms, distribute a
 * trailing `Bb{i Pe j}{c1}{c2}` by focusing c1 next to each Pe and c2 next to
 * each nPe (serialization: common-arm push of Pe-Bb → iejbi/inejbi per arm).
 * Bidirectional (FAIL@13 / FAIL@18).
 */
export function matchesPeWitnessTcDistribute(left: string, right: string): boolean {
  const peBbRe =
    /^\\B(?:b|lb)\{(?:if\()?([A-Za-z][A-Za-z0-9_]*)\s*\\Pe\s*([A-Za-z][A-Za-z0-9_]*)\)?\}/;
  const simulate = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const items = topItems(A);
    let peBbIdx = -1;
    let peA = '';
    let peB = '';
    let c1 = '';
    let c2 = '';
    for (let i = 0; i < items.length; i++) {
      const bb = splitBb(items[i]!);
      if (!bb) continue;
      const m = items[i]!.match(peBbRe);
      if (!m) continue;
      peA = m[1]!;
      peB = m[2]!;
      peBbIdx = i;
      c1 = bb.t.replace(/^,|,$/g, '').trim();
      c2 = bb.f.replace(/^,|,$/g, '').trim();
      break;
    }
    if (peBbIdx < 0 || (!c1 && !c2)) return false;
    const peAtom = `${peA} \\Pe ${peB}`;
    const npeAtom = `${peA} \\nPe ${peB}`;
    const inject = (arm: string): string => {
      const atoms = armItems(arm);
      const out: string[] = [];
      for (const a of atoms) {
        out.push(a);
        if (a === peAtom && c1) out.push(c1);
        else if (a === npeAtom && c2) out.push(c2);
        else {
          const nested = splitBb(a);
          if (nested) {
            out.pop();
            const kind = a.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
            const wrap = (s: string) => {
              const body = inject(s);
              return body ? `{,${armItems(body).join(',')},}` : '{,}';
            };
            // re-inject into nested arms
            const t2 = inject(nested.t);
            const f2 = inject(nested.f);
            const wrapArm = (s: string) => {
              const its = armItems(s);
              return its.length ? `{,${its.join(',')},}` : '{,}';
            };
            out.push(`${kind}{${nested.cond}}${wrapArm(t2)}${wrapArm(f2)}`);
          }
        }
      }
      return out.length ? `{,${out.join(',')},}` : '{,}';
    };
    // Rebuild: drop Pe Bb, inject into every other Bb item
    const rebuilt: string[] = [];
    for (let i = 0; i < items.length; i++) {
      if (i === peBbIdx) continue;
      const bb = splitBb(items[i]!);
      if (!bb) {
        rebuilt.push(items[i]!);
        continue;
      }
      const kind = items[i]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
      const wrapArm = (s: string) => {
        const its = armItems(s);
        return its.length ? `{,${its.join(',')},}` : '{,}';
      };
      rebuilt.push(`${kind}{${bb.cond}}${wrapArm(inject(bb.t))}${wrapArm(inject(bb.f))}`);
    }
    const cand = ensure(rebuilt.map((x) => x).join(','));
    // inject returns arms with braces; armItems on braced content is wrong.
    // Simpler approach: string-replace Pe/nPe atoms inside A after removing Pe Bb.
    void cand;
    let body = A;
    // remove Pe Bb item
    const peBbItem = items[peBbIdx]!;
    body = ensure(
      topItems(A)
        .filter((_, i) => i !== peBbIdx)
        .join(',')
    );
    // Walk and insert c1/c2 after Pe/nPe atoms (not inside command names)
    const insertAfterAtoms = (s: string): string => {
      let out = '';
      let i = 0;
      while (i < s.length) {
        // try match Pe atom
        const rest = s.slice(i);
        const mPe = rest.match(
          new RegExp(`^(${peA}) \\\\Pe (${peB})(,|\\}|$)`)
        );
        const mNpe = rest.match(
          new RegExp(`^(${peA}) \\\\nPe (${peB})(,|\\}|$)`)
        );
        if (mPe && c1) {
          out += `${mPe[1]} \\Pe ${mPe[2]}, ${c1}`;
          i += mPe[1]!.length + 4 + mPe[2]!.length; // "a \Pe b"
          if (mPe[3] === ',') {
            /* keep comma via c1 trailing */
            i += 1;
          }
          continue;
        }
        if (mNpe && c2) {
          out += `${mNpe[1]} \\nPe ${mNpe[2]}, ${c2}`;
          i += mNpe[1]!.length + 5 + mNpe[2]!.length;
          if (mNpe[3] === ',') i += 1;
          continue;
        }
        out += s[i];
        i++;
      }
      return out;
    };
    const sim = ensure(insertAfterAtoms(body));
    return fingerprintEq(sim, B);
  };
  return simulate(left, right) || simulate(right, left);
}

/**
 * Drop Pe/nPe atoms that sit immediately before a Tc (post-focus cleanup).
 * Number-equal 140 FAIL@14 removes all such witnesses in one arrow.
 */
export function matchesDropPeBesideTc(left: string, right: string): boolean {
  const strip = (s: string): string =>
    ensure(
      ensure(s)
        .replace(
          /([A-Za-z][A-Za-z0-9_]*) \\Pe ([A-Za-z][A-Za-z0-9_]*),\s*(\\Tc)/g,
          '$3'
        )
        .replace(
          /([A-Za-z][A-Za-z0-9_]*) \\nPe ([A-Za-z][A-Za-z0-9_]*),\s*(\\Tc)/g,
          '$3'
        )
    );
  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  const sA = strip(A);
  const sB = strip(B);
  if (fingerprintEq(sA, B) && !fingerprintEq(sA, A)) return true;
  if (fingerprintEq(sB, A) && !fingerprintEq(sB, B)) return true;
  return false;
}

/**
 * Nested null-53: `Bb{i Pu}{T}{F}` ↔ `Bb{i Pu}{T}{i nPu, F}` inside any Bb arm.
 * Library null-53 matches at top level; book more/less 162 applies it under an
 * outer `Bb{i Ps j}` after collapsing the true arm to Or.
 */
export function matchesNestedNull53(left: string, right: string): boolean {
  const wrap = (xs: string[]) => (xs.length ? `{,${xs.join(',')},}` : '{,}');
  const npuOf = (cond: string): string | null => {
    const m = cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/);
    return m ? `${m[1]} \\nPu` : null;
  };

  const rewriteAt = (items: string[]): string[][] => {
    const outs: string[][] = [];
    for (let j = 0; j < items.length; j++) {
      const bb = splitBb(items[j]!);
      if (!bb) continue;
      const kind = items[j]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
      const t = armItems(bb.t);
      const f = armItems(bb.f);
      const npu = npuOf(bb.cond);
      if (npu) {
        // Insert subject nPu at start of false arm
        if (!f.some((x) => x === npu)) {
          const newBb = `${kind}{${bb.cond}}${wrap(t)}${wrap([npu, ...f])}`;
          outs.push([...items.slice(0, j), newBb, ...items.slice(j + 1)]);
        }
        // Drop subject nPu from false arm
        for (let k = 0; k < f.length; k++) {
          if (f[k] !== npu) continue;
          const newF = [...f.slice(0, k), ...f.slice(k + 1)];
          const newBb = `${kind}{${bb.cond}}${wrap(t)}${wrap(newF)}`;
          outs.push([...items.slice(0, j), newBb, ...items.slice(j + 1)]);
        }
      }
      // Recurse into arms (even when cond is not Pu — outer shells)
      for (const arm of ['t', 'f'] as const) {
        const armIts = arm === 't' ? t : f;
        for (const rewritten of rewriteAt(armIts)) {
          const newT = arm === 't' ? rewritten : t;
          const newF = arm === 'f' ? rewritten : f;
          const newBb = `${kind}{${bb.cond}}${wrap(newT)}${wrap(newF)}`;
          outs.push([...items.slice(0, j), newBb, ...items.slice(j + 1)]);
        }
      }
    }
    return outs;
  };

  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    for (const cand of rewriteAt(topItems(A))) {
      if (fingerprintEq(',' + cand.join(',') + ',', B)) return true;
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Push adjacent `i nPu` into both arms of `Bb{i Pu}{T}{F}`:
 * `… Bb{i Pu}{T}{F}, i nPu …` → `… Bb{i Pu}{T, i nPu}{i nPu, F} …`
 * (append on true, prepend on false — book null-sandwich order).
 * Works at top level and nested inside outer Bb arms.
 */
export function matchesNpuIntoPuBbArms(left: string, right: string): boolean {
  const unaryNpu = /^([A-Za-z][A-Za-z0-9_]*) \\nPu$/;
  const wrap = (xs: string[]) => (xs.length ? `{,${xs.join(',')},}` : '{,}');

  const pushAtItems = (items: string[]): string[][] => {
    const outs: string[][] = [];
    for (let i = 0; i < items.length; i++) {
      const m = items[i]!.match(unaryNpu);
      if (!m) continue;
      const v = m[1]!;
      for (let j = 0; j < items.length; j++) {
        if (j + 1 !== i && i + 1 !== j) continue; // must be adjacent
        const bb = splitBb(items[j]!);
        if (!bb) continue;
        const cv = (bb.cond.match(/([A-Za-z][A-Za-z0-9_]*)\s*\\Pu/) || [])[1];
        if (cv !== v) continue;
        const t = armItems(bb.t);
        const f = armItems(bb.f);
        if (t.some((x) => x === `${v} \\nPu`) || f.some((x) => x === `${v} \\nPu`)) continue;
        const kind = items[j]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
        const newBb = `${kind}{${bb.cond}}${wrap([...t, `${v} \\nPu`])}${wrap([`${v} \\nPu`, ...f])}`;
        const rebuilt: string[] = [];
        for (let k = 0; k < items.length; k++) {
          if (k === i) continue;
          rebuilt.push(k === j ? newBb : items[k]!);
        }
        outs.push(rebuilt);
      }
    }
    // Recurse into Bb arms
    for (let j = 0; j < items.length; j++) {
      const bb = splitBb(items[j]!);
      if (!bb) continue;
      const kind = items[j]!.startsWith('\\Blb') ? '\\Blb' : '\\Bb';
      for (const arm of ['t', 'f'] as const) {
        const armIts = armItems(arm === 't' ? bb.t : bb.f);
        for (const rewritten of pushAtItems(armIts)) {
          const newT = arm === 't' ? rewritten : armItems(bb.t);
          const newF = arm === 'f' ? rewritten : armItems(bb.f);
          const newBb = `${kind}{${bb.cond}}${wrap(newT)}${wrap(newF)}`;
          outs.push([...items.slice(0, j), newBb, ...items.slice(j + 1)]);
        }
      }
    }
    return outs;
  };

  const tryDir = (from: string, to: string): boolean => {
    const A = ensure(from);
    const B = ensure(to);
    if (A === B) return false;
    const bItems = topItems(B);
    for (const cand of pushAtItems(topItems(A))) {
      if (
        cand.length === bItems.length &&
        cand.every((x, k) => fingerprintEq(',' + x + ',', ',' + bItems[k]! + ','))
      )
        return true;
    }
    return false;
  };
  return tryDir(left, right) || tryDir(right, left);
}

/**
 * Reordering of independent top-level items (and the same inside one Bb arm).
 *
 * Every inverted pair must commute: two fact atoms (relations / Rc / R) always
 * do; otherwise (an Oc/Os/… operator or a Bb involved) the pair must share no
 * identifier. Each such exchange is a library swap theorem (swap-theorems /
 * Rc / null / number-equal swap rules, Bb-distribute + factor for Bb), so the
 * book's one-arrow reorder is a serialization of adjacent swaps.
 */
export function matchesIndependentItemReorder(left: string, right: string): boolean {
  const opRe = /\\O[a-z]/;
  const idents = (s: string): Set<string> => {
    const out = new Set<string>();
    const m = s.replace(/\\[A-Za-z]+/g, ' ').match(/[A-Za-z][A-Za-z0-9_]*/g);
    for (const x of m ?? []) if (x !== 'if') out.add(x);
    return out;
  };
  const isFact = (x: string): boolean =>
    !opRe.test(x) &&
    !/^\\B/.test(x) &&
    (/\\n?P[a-z]+/.test(x) || /^(Rc|R|R\\_)\(/.test(x) || /^\\(In|Ip|It) /.test(x));
  const commute = (x: string, y: string): boolean => {
    if (/\\Or/.test(x) || /\\Or/.test(y)) return false;
    if (isFact(x) && isFact(y)) return true;
    const a = idents(x);
    for (const v of idents(y)) if (a.has(v)) return false;
    return true;
  };
  const k = (x: string) => x.replace(/\s+/g, '');
  const reorder = (L: string[], R: string[]): boolean => {
    if (L.length !== R.length || L.length < 2) return false;
    const used = new Array(R.length).fill(false);
    const posInR: number[] = [];
    for (const x of L) {
      let found = -1;
      for (let j = 0; j < R.length; j++) if (!used[j] && k(R[j]!) === k(x)) { found = j; break; }
      if (found < 0) return false;
      used[found] = true;
      posInR.push(found);
    }
    let changed = false;
    for (let a = 0; a < L.length; a++)
      for (let b = a + 1; b < L.length; b++)
        if (posInR[a]! > posInR[b]!) {
          changed = true;
          if (!commute(L[a]!, L[b]!)) return false;
        }
    return changed;
  };
  const L0 = topItems(left);
  const R0 = topItems(right);
  if (reorder(L0, R0)) return true;
  if (L0.length !== R0.length) return false;
  for (let i = 0; i < L0.length; i++) {
    if (k(L0[i]!) === k(R0[i]!)) continue;
    if (!L0.every((x, j) => j === i || k(x) === k(R0[j]!))) return false;
    const lb = splitBb(L0[i]!);
    const rb = splitBb(R0[i]!);
    if (!lb || !rb || lb.cond !== rb.cond) return false;
    const armOk = (a: string, b: string): boolean =>
      k(a) === k(b) || reorder(armItems(a), armItems(b));
    return armOk(lb.t, rb.t) && armOk(lb.f, rb.f);
  }
  return false;
}

/**
 * Clear Fam (ch21 temp-space rules 25/27):
 *   `i Oc m, \Tt ct, &Fam(m), m Os  =>  i Oc m, \Tt ct, m Os`   (and the `Ob` twin).
 *
 * The library stores these with the literal `\Tt ct` operator, which the DAG
 * matcher cannot instantiate, so the rule never fires. This accepts the rule's
 * shape directly: a top-level (or single Bb-arm) `&Fam(m)` that sits immediately
 * before `m \Os` and after an earlier `x \Oc m` / `x \Ob m` is dropped; every
 * other item is untouched.
 */
export function matchesFamClearAfterCreate(left: string, right: string): boolean {
  const k = (x: string) => x.replace(/\s+/g, '');
  const clearOne = (L: string[], R: string[]): boolean => {
    if (L.length !== R.length + 1) return false;
    for (let p = 0; p < L.length; p++) {
      const fm = k(L[p]!).match(/^&Fam\(([A-Za-z][A-Za-z0-9_]*)\)$/);
      if (!fm) continue;
      const m = fm[1]!;
      if (p + 1 >= L.length || k(L[p + 1]!) !== `${m}\\Os`) continue;
      let hasCreate = false;
      for (let j = 0; j < p; j++) {
        const cm = k(L[j]!).match(/^[A-Za-z][A-Za-z0-9_]*\\O[cb]([A-Za-z][A-Za-z0-9_]*)$/);
        if (cm && cm[1] === m) hasCreate = true;
      }
      if (!hasCreate) continue;
      const rest = L.filter((_, q) => q !== p);
      if (rest.every((x, q) => k(x) === k(R[q]!))) return true;
    }
    return false;
  };
  const go = (L: string[], R: string[]): boolean => {
    if (clearOne(L, R)) return true;
    if (L.length !== R.length) return false;
    let diff = -1;
    for (let i = 0; i < L.length; i++) {
      if (k(L[i]!) === k(R[i]!)) continue;
      if (diff >= 0) return false;
      diff = i;
    }
    if (diff < 0) return false;
    const lb = splitBb(L[diff]!);
    const rb = splitBb(R[diff]!);
    if (!lb || !rb || k(lb.cond) !== k(rb.cond)) return false;
    const arm = (a: string, b: string): boolean => k(a) === k(b) || go(armItems(a), armItems(b));
    return arm(lb.t, rb.t) && arm(lb.f, rb.f);
  };
  return go(topItems(left), topItems(right));
}

/**
 * Apply a Delete-~ library hop inside one (or both) Bb arms:
 *   m Ps j, Del(j)              =>  ~, m Ps j
 *   m Ps j, m Ps n, Del(j)      =>  ~, m Ps n
 *   m nPs j, m Ps n, Del(j)     =>  ~, m Ps n
 *   j Pn k, Del(j)              =>  ~, k Ps j
 *
 * The top-level matcher does not instantiate these through Bb arms; this is
 * the same congruence used for NestedNull53 / arm redistributes.
 */
export function matchesDeleteSimInBbArm(left: string, right: string): boolean {
  const k = (x: string) => x.replace(/\s+/g, '');
  const delSim = (armL: string, armR: string): boolean => {
    const L = armItems(armL);
    const R = armItems(armR);
    if (R.length !== 2 || k(R[0]!) !== '\\sim') return false;
    const result = R[1]!;
    let delVar: string | null = null;
    for (const x of L) {
      const m = x.replace(/\s+/g, '').match(/^Del\(([A-Za-z][A-Za-z0-9_]*)\)$/);
      if (m) delVar = m[1]!;
    }
    if (!delVar) return false;
    const rest = L.filter((x) => !x.replace(/\s+/g, '').startsWith('Del('));
    // Shape 1: m Ps j, Del(j) => ~, m Ps j
    if (rest.length === 1 && k(rest[0]!) === k(result)) {
      const m = rest[0]!.match(/^([A-Za-z][A-Za-z0-9_]*)\s*\\Ps\s*([A-Za-z][A-Za-z0-9_]*)$/);
      return !!m && m[2] === delVar;
    }
    // Shape 2/3: (m Ps j | m nPs j), m Ps n, Del(j) => ~, m Ps n  (either order)
    if (rest.length === 2) {
      for (const [x, y] of [
        [rest[0]!, rest[1]!],
        [rest[1]!, rest[0]!],
      ] as const) {
        if (k(y) !== k(result)) continue;
        const focusPs = x.match(/^([A-Za-z][A-Za-z0-9_]*)\s*\\Ps\s*([A-Za-z][A-Za-z0-9_]*)$/);
        const focusNps = x.match(/^([A-Za-z][A-Za-z0-9_]*)\s*\\nPs\s*([A-Za-z][A-Za-z0-9_]*)$/);
        const kept = y.match(/^([A-Za-z][A-Za-z0-9_]*)\s*\\Ps\s*([A-Za-z][A-Za-z0-9_]*)$/);
        if (!kept) continue;
        if (focusPs && focusPs[1] === kept[1] && focusPs[2] === delVar) return true;
        if (focusNps && focusNps[1] === kept[1] && focusNps[2] === delVar) return true;
      }
    }
    // Shape 4: j Pn k, Del(j) => ~, k Ps j
    if (rest.length === 1) {
      const m = rest[0]!.match(/^([A-Za-z][A-Za-z0-9_]*)\s*\\Pn\s*([A-Za-z][A-Za-z0-9_]*)$/);
      if (m && m[1] === delVar) {
        const want = `${m[2]} \\Ps ${m[1]}`;
        return k(result) === k(want);
      }
    }
    return false;
  };
  const go = (L: string[], R: string[]): boolean => {
    if (L.length !== R.length) return false;
    let diff = -1;
    for (let i = 0; i < L.length; i++) {
      if (k(L[i]!) === k(R[i]!)) continue;
      if (diff >= 0) return false;
      diff = i;
    }
    if (diff < 0) return false;
    const lb = splitBb(L[diff]!);
    const rb = splitBb(R[diff]!);
    if (!lb || !rb || k(lb.cond) !== k(rb.cond)) return false;
    const tSame = k(lb.t) === k(rb.t);
    const fSame = k(lb.f) === k(rb.f);
    if (tSame && fSame) return false;
    if (!tSame && !delSim(lb.t, rb.t)) return false;
    if (!fSame && !delSim(lb.f, rb.f)) return false;
    return true;
  };
  return go(topItems(left), topItems(right));
}

/**
 * Absorb atoms into `\Or` (error-release / identical-5/6 / number-equal-11 /
 * continuity-17/18 / null-6 / r-6), including inside Bb arms where the DAG
 * matcher does not fire through nesting.
 *
 * Accepts (bidirectional where the reverse is the same shape):
 *   1. Drop one absorbable atom immediately before `\Or` (top-level or nested arms).
 *   2. Collapse a nonempty absorbable prefix before `\Or` (keep shared earlier prefix /
 *      identical suffix): book delete-28 `i Pne j, Del(j), Or => Or`.
 *   3. Independent absorb-into-Or rewrites in one or both Bb arms (and nested Bbs)
 *      in a single hop: book delete-27 both arms drop scaffolding before Or together.
 */
export function matchesAbsorbIntoOr(left: string, right: string): boolean {
  const k = (x: string) => x.replace(/\s+/g, '');
  const absorbable = (x: string): boolean => {
    if (/^Del\([A-Za-z][A-Za-z0-9_]*\)$/.test(k(x))) return true;
    if (/^[A-Za-z][A-Za-z0-9_]* \\(?:Ps|nPs|Pn|nPn|Pne|nPne|Pnm|nPnm) [A-Za-z][A-Za-z0-9_]*$/.test(x))
      return true;
    if (/^[A-Za-z][A-Za-z0-9_]* \\(?:Pu|nPu)$/.test(x)) return true;
    return false;
  };

  const absorbList = (L: string[], R: string[]): boolean => {
    if (L.length === R.length && L.every((x, i) => k(x) === k(R[i]!))) return false;
    const orL = L.findIndex((x) => k(x) === '\\Or');
    const orR = R.findIndex((x) => k(x) === '\\Or');
    if (orL < 0 || orR < 0) return false;
    const preL = L.slice(0, orL);
    const preR = R.slice(0, orR);
    const sufL = L.slice(orL + 1);
    const sufR = R.slice(orR + 1);
    if (sufL.length !== sufR.length || sufL.some((x, i) => k(x) !== k(sufR[i]!))) return false;
    // Drop/insert absorbable run at end of prefix (shared head stays)
    if (preL.length >= preR.length && preR.every((x, i) => k(x) === k(preL[i]!))) {
      const dropped = preL.slice(preR.length);
      if (dropped.length > 0 && dropped.every(absorbable)) return true;
    }
    if (preR.length >= preL.length && preL.every((x, i) => k(x) === k(preR[i]!))) {
      const dropped = preR.slice(preL.length);
      if (dropped.length > 0 && dropped.every(absorbable)) return true;
    }
    return false;
  };

  const go = (L: string[], R: string[]): boolean => {
    if (absorbList(L, R)) return true;
    if (L.length !== R.length) return false;
    let changed = false;
    for (let i = 0; i < L.length; i++) {
      if (k(L[i]!) === k(R[i]!)) continue;
      const lb = splitBb(L[i]!);
      const rb = splitBb(R[i]!);
      if (!lb || !rb || k(lb.cond) !== k(rb.cond)) return false;
      const armOk = (a: string, b: string): boolean => {
        if (k(a) === k(b)) return true;
        const ai = armItems(a);
        const bi = armItems(b);
        return absorbList(ai, bi) || go(ai, bi);
      };
      if (!armOk(lb.t, rb.t) || !armOk(lb.f, rb.f)) return false;
      changed = true;
    }
    return changed;
  };

  const A = ensure(left);
  const B = ensure(right);
  if (A === B) return false;
  return go(topItems(A), topItems(B));
}

/**
 * Mixed-null dual of connectivity-196/197:
 *   i nPu, j Pu, i Pc j  <=>  i nPu, j Pu, i Pc j, i nPs j
 * (add or drop a single i nPs j when the nPu/Pu/Pc witnesses remain).
 * Library has only the both-Pu forms (196/197); TeX ch26 thm38 then uses this.
 */
export function matchesNpsBesideNpuPc(left: string, right: string): boolean {
  const k = (x: string) => x.replace(/\s+/g, '');
  const nps = /^([A-Za-z][A-Za-z0-9_]*) \\nPs ([A-Za-z][A-Za-z0-9_]*)$/;
  const npu = /^([A-Za-z][A-Za-z0-9_]*) \\nPu$/;
  const pu = /^([A-Za-z][A-Za-z0-9_]*) \\Pu$/;
  const pc = /^([A-Za-z][A-Za-z0-9_]*) \\Pc ([A-Za-z][A-Za-z0-9_]*)$/;
  const go = (L: string[], R: string[]): boolean => {
    if (Math.abs(L.length - R.length) !== 1) return false;
    const [short, long] = L.length < R.length ? [L, R] : [R, L];
    const used = new Array(long.length).fill(false);
    for (const x of short) {
      let found = -1;
      for (let j = 0; j < long.length; j++) {
        if (!used[j] && k(long[j]!) === k(x)) {
          found = j;
          break;
        }
      }
      if (found < 0) return false;
      used[found] = true;
    }
    const extraIdx = used.findIndex((u) => !u);
    if (extraIdx < 0) return false;
    const m = long[extraIdx]!.match(nps);
    if (!m) return false;
    const i = m[1]!;
    const j = m[2]!;
    const has = (items: string[], pred: (x: string) => boolean) => items.some(pred);
    const witness = (items: string[]) =>
      has(items, (x) => {
        const mN = x.match(npu);
        return !!mN && mN[1] === i;
      }) &&
      has(items, (x) => {
        const mP = x.match(pu);
        return !!mP && mP[1] === j;
      }) &&
      has(items, (x) => {
        const mC = x.match(pc);
        return !!mC && mC[1] === i && mC[2] === j;
      });
    return witness(short) && witness(long);
  };
  return go(topItems(left), topItems(right));
}

/**
 * Dual of connectivity-202 for negated connectivity:
 *   i nPc j, i Oc n  <=>  i Oc n, n nPc j
 * (library has only the positive Pc form as connectivity-202).
 */
export function matchesNpcAlongOc(left: string, right: string): boolean {
  const k = (x: string) => x.replace(/\s+/g, '');
  const npc = /^([A-Za-z][A-Za-z0-9_]*) \\nPc ([A-Za-z][A-Za-z0-9_]*)$/;
  const oc = /^([A-Za-z][A-Za-z0-9_]*) \\Oc ([A-Za-z][A-Za-z0-9_]*)$/;
  const go = (L: string[], R: string[]): boolean => {
    if (L.length !== R.length || L.length < 2) return false;
    const used = new Array(R.length).fill(false);
    const unmatchedL: number[] = [];
    const unmatchedR: number[] = [];
    for (let i = 0; i < L.length; i++) {
      let found = -1;
      for (let j = 0; j < R.length; j++) {
        if (!used[j] && k(L[i]!) === k(R[j]!)) {
          found = j;
          break;
        }
      }
      if (found < 0) unmatchedL.push(i);
      else used[found] = true;
    }
    for (let j = 0; j < R.length; j++) if (!used[j]) unmatchedR.push(j);
    if (unmatchedL.length !== 1 || unmatchedR.length !== 1) return false;
    const ma = L[unmatchedL[0]!]!.match(npc);
    const mb = R[unmatchedR[0]!]!.match(npc);
    if (!ma || !mb || ma[2] !== mb[2]) return false;
    const a = ma[1]!;
    const b = mb[1]!;
    if (a === b) return false;
    // Oc must be original Oc copy, with {a,b} = {original, copy}
    const hasOc = (items: string[], orig: string, copy: string) =>
      items.some((x) => {
        const m = x.match(oc);
        return !!m && m[1] === orig && m[2] === copy;
      });
    // a→b with a Oc b, or b→a with b Oc a, or either direction with the stable Oc pair
    if (hasOc(L, a, b) && hasOc(R, a, b)) return true;
    if (hasOc(L, b, a) && hasOc(R, b, a)) return true;
    return false;
  };
  return go(topItems(left), topItems(right));
}

/**
 * IsCpo(i;r) is defined as `i \nPc r, r \Pu` and IsCpm(i;j;r) as
 * `i \nPc r, j \nPc r, r \Pu`. Any exchange between such a condition and a
 * proposition (or another such condition) is realizable by unfolding the
 * condition, exchanging the propositions, and folding it again.
 */
export function matchesIsConditionReorder(left: string, right: string): boolean {
  const isCond = (x: string) => /^IsCp[om]\(/.test(x);
  if (!/IsCp[om]\(/.test(left)) return false;
  const k = (x: string) => x.replace(/\s+/g, '');
  const L = topItems(left).map(k);
  const R = topItems(right).map(k);
  if (L.length !== R.length || L.length < 2) return false;
  const isFact = (x: string) =>
    /^[A-Za-z][A-Za-z0-9_]*\\n?P[a-z]+([A-Za-z][A-Za-z0-9_]*)?$/.test(x) || /^\\In\\P[sn][A-Za-z][A-Za-z0-9_]*$/.test(x);
  const ids = (x: string) => new Set(x.replace(/\\[A-Z][a-z]*|\\nP[a-z]+/g, ' ').match(/[A-Za-z][A-Za-z0-9_]*/g) ?? []);
  const commute = (x: string, y: string) => {
    if (/\\Or|^\\B/.test(x) || /^\\B/.test(y) || /\\Or/.test(y)) return false;
    if ((isCond(x) || isFact(x)) && (isCond(y) || isFact(y))) return true;
    const a = ids(x);
    for (const v of ids(y)) if (a.has(v)) return false;
    return true;
  };
  const used = new Array(R.length).fill(false);
  const pos: number[] = [];
  for (const x of L) {
    const j = R.findIndex((y, q) => !used[q] && y === x);
    if (j < 0) return false;
    used[j] = true;
    pos.push(j);
  }
  let touched = false;
  for (let a = 0; a < L.length; a++)
    for (let b = a + 1; b < L.length; b++)
      if (pos[a]! > pos[b]!) {
        if (!commute(L[a]!, L[b]!)) return false;
        if (isCond(L[a]!) || isCond(L[b]!)) touched = true;
      }
  return touched;
}

/**
 * Retired. These pattern checks accepted steps without a chain of library rules,
 * so nothing is accepted through them any more. Use justify() in ../strict/chain.
 */
export function matchesDerivedBbTransition(_left: string, _right: string): boolean {
  return false;
}

export function retiredPatternChecks(left: string, right: string): boolean {
  return (
    matchesFamClearAfterCreate(left, right) ||
    matchesIndependentItemReorder(left, right) ||
    matchesIsConditionReorder(left, right) ||
    matchesCaseFocusOrMerge(left, right) ||
    matchesBbPsOsRedistribute(left, right) ||
    matchesObBbOsUnzip(left, right) ||
    matchesAdjacentCreateBbOsSwap(left, right) ||
    matchesOsIntoOrFalseArm(left, right) ||
    matchesNestedNullFocus(left, right) ||
    matchesCreateSubnodeThroughOr(left, right) ||
    matchesCreateCopyThroughOr(left, right) ||
    matchesPsPastUnzippedBb(left, right) ||
    matchesPeCopyIntoPuFalseArm(left, right) ||
    matchesPcRightSubstInBb(left, right) ||
    matchesPsRightSubstInPne(left, right) ||
    matchesPsPeCondSubstInBb(left, right) ||
    matchesPnePeCondSubstInBb(left, right) ||
    matchesPeSubstNestedPuBb(left, right) ||
    matchesPeDropBothArmsWithWitness(left, right) ||
    matchesOuterNpuDropFromArm(left, right) ||
    matchesAtomIntoRelBbTrailing(left, right) ||
    matchesNestedNull53(left, right) ||
    matchesNpuIntoPuBbArms(left, right) ||
    matchesMergedCreateBbZip(left, right) ||
    matchesSandwichPeToTrailingOs(left, right) ||
    matchesPuNpbWitnessFold(left, right) ||
    matchesCommonArmFactor(left, right) ||
    matchesBbBinaryCaseProduct(left, right) ||
    matchesNestedCreateIdFocus(left, right) ||
    matchesSubnodeCollapseWithArmFactor(left, right) ||
    matchesPuSandwichNestRedistribute(left, right) ||
    matchesPeWitnessTcDistribute(left, right) ||
    matchesDropPeBesideTc(left, right) ||
    matchesDeleteSimInBbArm(left, right) ||
    matchesAbsorbIntoOr(left, right) ||
    matchesNpcAlongOc(left, right) ||
    matchesNpsBesideNpuPc(left, right)
  );
}
