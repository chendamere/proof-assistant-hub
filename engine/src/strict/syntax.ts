/**
 * Strict syntax tree for UL code. Anything that does not parse completely is rejected.
 */

export type Atom = { k: 'a'; op: string; a: string[]; s: string };
export type Hole = { k: 'h'; n: string; s: string };
export type Branch = { k: 'b'; kind: 'Bb' | 'Blb' | 'Brb'; c: Atom | null; t: Seq; f: Seq; s: string };
export type Item = Atom | Hole | Branch;
export type Seq = Item[];

const POSTFIX = new Set(['\\Os', '\\On', '\\Op', '\\Pu', '\\nPu']);
const PREFIX = new Set(['\\Ot', '\\Og', '\\Tc', '\\Tt']);
const BINARY = new Set(['\\Oc', '\\Od', '\\Ob', '\\Oa', '\\Oe']);
for (const p of ['s', 'e', 'c', 'n', 'b', 'p', 'ne', 'nl', 'nm', 'nme', 'nle']) {
  BINARY.add('\\P' + p);
  BINARY.add('\\nP' + p);
}

const NAME = '[A-Za-z][A-Za-z0-9_]*|\\d+|\\\\(?:In|Ip|It|varnothing)';
const reName = new RegExp(`^(?:${NAME})$`);
const reTok = new RegExp(`\\\\[A-Za-z]+|[A-Za-z][A-Za-z0-9_]*|\\d+|\\S`, 'g');
const rePlus = new RegExp(`^(${NAME})\\s*(\\+|\\\\times|×)\\s*(${NAME})\\s*:\\s*(${NAME})$`);
const reDecl = new RegExp(`^(\\\\n?Nul|\\d+)\\s*:\\s*(${NAME})$`);
const reFn = new RegExp(`^&?([A-Z][A-Za-z0-9_]*)\\s*\\(([^()]*)\\)(?:\\s*:\\s*(${NAME}))?$`);

/** Flags, the empty node and numerals are constants. */
export const isConst = (v: string): boolean => v[0] === '\\' || (v.charCodeAt(0) >= 48 && v.charCodeAt(0) <= 57);

const atoms = new Map<string, Atom>();
export function atom(op: string, a: string[]): Atom {
  const key = op + '|' + a.join(',');
  let x = atoms.get(key);
  if (x) return x;
  let s: string;
  if (op === '+') s = `${a[0]}+${a[1]}:${a[2]}`;
  else if (op === '*') s = `${a[0]} \\times ${a[1]}:${a[2]}`;
  else if (op === '\\Nul' || op === '\\nNul') s = `${op}:${a[0]}`;
  else if (op.startsWith('#')) s = `${op.slice(1)}:${a[0]}`;
  else if (op.startsWith(OPEN)) s = `\\Tc open_${op.slice(OPEN.length)}`;
  else if (op.startsWith('!')) s = op.slice(1);
  else if (op[0] !== '\\') {
    if (op.endsWith(':')) s = `${op.slice(0, -1)}(${a.slice(0, -1).join(';')}):${a[a.length - 1]}`;
    else s = `${op === 'Tm' || op === 'Fam' ? '&' : ''}${op}(${a.join(';')})`;
  } else if (a.length === 0) s = op;
  else if (a.length === 1) s = POSTFIX.has(op) ? `${a[0]} ${op}` : `${op} ${a[0]}`;
  else s = `${a[0]} ${op} ${a[1]}`;
  x = { k: 'a', op, a, s };
  atoms.set(key, x);
  return x;
}

export const hole = (n: string): Hole => ({ k: 'h', n, s: `\\Tc ${n}` });

export function show(seq: Seq): string {
  return seq.length ? ',' + seq.map((x) => x.s).join(',') + ',' : ',';
}

export function branch(kind: Branch['kind'], c: Atom | null, t: Seq, f: Seq): Branch {
  const s = kind === 'Brb' ? `\\Brs{${show(t)}}{${show(f)}}` : `\\${kind}{${c ? c.s : ''}}{${show(t)}}{${show(f)}}`;
  return { k: 'b', kind, c, t, f, s };
}

export const withArm = (b: Branch, arm: 't' | 'f', s: Seq): Branch =>
  arm === 't' ? branch(b.kind, b.c, s, b.f) : branch(b.kind, b.c, b.t, s);

export function splitTop(s: string): string[] {
  const out: string[] = [];
  let d = 0;
  let start = 0;
  for (let i = 0; i <= s.length; i++) {
    const ch = s[i];
    if (ch === '{' || ch === '(') d++;
    else if (ch === '}' || ch === ')') d--;
    else if ((ch === ',' && d === 0) || i === s.length) {
      const p = s.slice(start, i).trim();
      if (p) out.push(p);
      start = i + 1;
    }
  }
  return out;
}

function brace(s: string, i: number): [string, number] | null {
  while (s[i] === ' ') i++;
  if (s[i] !== '{') return null;
  let d = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '{') d++;
    else if (s[j] === '}' && --d === 0) return [s.slice(i + 1, j), j + 1];
  }
  return null;
}

function parseAtom(s: string): Atom | null {
  let m: RegExpMatchArray | null;
  if (s.includes(':')) {
    if ((m = s.match(rePlus))) return atom(m[2] === '+' ? '+' : '*', [m[1]!, m[3]!, m[4]!]);
    if ((m = s.match(reDecl))) return atom(m[1]![0] === '\\' ? m[1]! : '#' + m[1], [m[2]!]);
  }
  if ((m = s.match(/^\\Tc open_(\d+[abc])$/))) return atom(OPEN + m[1], []);
  if ((m = s.match(reFn))) {
    const args = m[2]!.split(';').map((x) => x.trim());
    if (!args.every((x) => reName.test(x))) return null;
    return m[3] ? atom(m[1]! + ':', [...args, m[3]]) : atom(m[1]!, args);
  }
  if (/^!?[A-Z][A-Za-z0-9]*$/.test(s)) return atom('!' + s, []);
  const tok = s.match(reTok) ?? [];
  const at = tok.findIndex((t) => t === '\\Or' || POSTFIX.has(t) || PREFIX.has(t) || BINARY.has(t));
  if (at < 0) return null;
  const op = tok[at]!;
  const a = tok.filter((_, i) => i !== at);
  if (!a.every((x) => reName.test(x))) return null;
  const arity = op === '\\Or' ? 0 : BINARY.has(op) ? 2 : 1;
  return a.length === arity ? atom(op, a) : null;
}

/**
 * A proof about a half branch leaves the rest of each arm unwritten. That rest is
 * stood in for by an opaque marker, so only rules that leave it alone can apply.
 */
export const OPEN = '!open';
const open = (id: number, arm: string) => atom(OPEN + id + arm, []);

function parseSeq(s: string, holes: boolean, ctr = { n: 0 }): Seq | null {
  const out: Seq = [];
  for (const it of splitTop(s)) {
    const m = it.match(/^\\(Bb|Bs|Blb|Bls|Brb|Brs)\s*\{/);
    if (m) {
      const kind: Branch['kind'] = m[1]!.startsWith('Bl') ? 'Blb' : m[1]!.startsWith('Br') ? 'Brb' : 'Bb';
      const id = kind !== 'Bb' && !holes ? ctr.n++ : -1;
      let i = it.indexOf('{');
      let c: Atom | null = null;
      if (kind !== 'Brb') {
        const g = brace(it, i);
        if (!g) return null;
        i = g[1];
        let cs = g[0].replace(/^[\s,]+|[\s,]+$/g, '');
        const w = cs.match(/^if\s*\((.*)\)$/);
        if (w) cs = w[1]!.trim();
        if (cs) {
          c = parseAtom(cs);
          if (!c) return null;
        }
      }
      const g1 = brace(it, i);
      if (!g1) return null;
      const g2 = brace(it, g1[1]);
      if (!g2 || it.slice(g2[1]).trim()) return null;
      const t = parseSeq(g1[0], holes, ctr);
      const f = parseSeq(g2[0], holes, ctr);
      if (!t || !f) return null;
      if (id < 0) out.push(branch(kind, c, t, f));
      else if (kind === 'Blb') out.push(branch('Bb', c, [...t, open(id, 'a')], [...f, open(id, 'b')]));
      else out.push(branch('Bb', open(id, 'c'), [open(id, 'a'), ...t], [open(id, 'b'), ...f]));
      continue;
    }
    const x = parseAtom(it);
    if (!x) return null;
    out.push(holes && (x.op === '\\Tc' || x.op === '\\Tt') ? hole(x.a[0]!) : x);
  }
  return out;
}

const cache = new Map<string, Seq | null>();
/**
 * Parse code. With `pattern`, \Tc and \Tt are holes. Half branches (\Blb, \Brs)
 * are only meaningful in rule text, so they are accepted when `pattern` is set.
 */
export function parse(src: string, pattern = false): Seq | null {
  const key = (pattern ? 'p' : 'c') + src;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const s = src
    .replace(/^\uE000OF/, '')
    .replace(/R\\_\(/g, 'R_(')
    .replace(/\\&/g, '&')
    .replace(/_\{(\d+)\}/g, '_$1')
    .replace(/\s+/g, ' ');
  const r = parseSeq(s, pattern);
  if (cache.size > 20000) cache.clear();
  cache.set(key, r);
  return r;
}

/** `\sim` stands for the whole other side of the rule. */
export function expandSides(left: string, right: string): [string, string] {
  const isSim = (x: string) => x === '\\sim' || x === '~';
  const L = splitTop(left);
  const R = splitTop(right);
  const ex = (a: string[], b: string[]) => ',' + a.flatMap((x) => (isSim(x) ? b.filter((y) => !isSim(y)) : [x])).join(',') + ',';
  return [ex(L, R), ex(R, L)];
}

export function eachAtom(seq: Seq, f: (x: Atom) => void): void {
  for (const x of seq) {
    if (x.k === 'a') f(x);
    else if (x.k === 'b') {
      if (x.c) f(x.c);
      eachAtom(x.t, f);
      eachAtom(x.f, f);
    }
  }
}
export function eachItem(seq: Seq, f: (x: Item) => void): void {
  for (const x of seq) {
    f(x);
    if (x.k === 'b') {
      eachItem(x.t, f);
      eachItem(x.f, f);
    }
  }
}
export function names(seq: Seq): Set<string> {
  const s = new Set<string>();
  eachAtom(seq, (x) => {
    if (x.op !== '\\Tc' && x.op !== '\\Tt') for (const v of x.a) if (!isConst(v)) s.add(v);
  });
  return s;
}
export function holesOf(seq: Seq): Set<string> {
  const s = new Set<string>();
  eachItem(seq, (x) => {
    if (x.k === 'h') s.add(x.n);
  });
  return s;
}
export function same(a: Seq, b: Seq): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && a[i]!.s !== b[i]!.s) return false;
  return true;
}
export const eq = (a: Item, b: Item): boolean => a === b || a.s === b.s;

/** Operand created by this operation, if any. */
export function created(x: Atom): string | null {
  switch (x.op) {
    case '\\Oc':
    case '\\Od':
    case '\\Ob':
      return x.a[1]!;
    case '\\Ot':
    case '\\Og':
    case '\\Nul':
    case '\\nNul':
      return x.a[0]!;
    case '+':
    case '*':
      return x.a[2]!;
  }
  return x.op[0] === '#' || x.op.endsWith(':') ? x.a[x.a.length - 1]! : null;
}

/** Naming conflicts: creating a live operand, or using a released one. */
export function conflicts(seq: Seq): Set<string> {
  const out = new Set<string>();
  const walk = (s: Seq, st: Map<string, boolean>) => {
    const use = (v: string) => {
      if (st.get(v) === false) out.add('use ' + v);
      else st.set(v, true);
    };
    for (const x of s) {
      if (x.k === 'b') {
        if (x.c) x.c.a.forEach(use);
        const a = new Map(st);
        const b = new Map(st);
        walk(x.t, a);
        walk(x.f, b);
        for (const [v, l] of a) if (b.get(v) === l || !b.has(v)) st.set(v, l);
        for (const [v, l] of b) if (!a.has(v)) st.set(v, l);
        continue;
      }
      if (x.k !== 'a' || x.op === '\\Tc' || x.op === '\\Tt') continue;
      const c = created(x);
      for (const v of x.a) if (v !== c && !isConst(v)) use(v);
      if (c) {
        if (st.get(c) === true) out.add('create ' + c);
        st.set(c, true);
      }
      if (x.op === '\\Os') st.set(x.a[0]!, false);
    }
  };
  walk(seq, new Map());
  return out;
}
