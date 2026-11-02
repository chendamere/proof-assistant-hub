import fs from 'fs';
/**
 * Mid-path fills for Recursive_Function_Rc (ch18).
 * Each fill: theorem number, proof part ('then'|'base'|'flat'), step index k (from -> to = steps[k] -> steps[k+1]),
 * and mids (inserted after steps[k]).
 */
export type Fill = { thm: number; part: 'then' | 'base' | 'flat'; k: number; mids: string[]; note?: string };

export const fills: Fill[] = [];

// ---------- notation helpers ----------
type It = string | string[];
const flat = (items: It[]): string[] => items.flatMap((x) => (Array.isArray(x) ? x : [x])).filter((x) => x !== '');
/** expression: , a, b, c, */
export const E = (...items: It[]) => ', ' + flat(items).join(', ') + (flat(items).length ? ',' : '');
/** Bb with arms given as item lists */
export const Bb = (cond: string, A: It[], B: It[]) => String.raw`\Bb{if(${cond})}{${E(...A)}}{${E(...B)}}`;
// strip: Bb arms "{, a, b,}" ; empty arm "{,}"
const Bbe = (cond: string, A: It[], B: It[]) => Bb(cond, A, B).replace(/\{, ,\}/g, '{,}').replace(/\{,\}/g, '{,}');

const IPs = String.raw`\In \Ps i`;
const IPn = String.raw`\In \Pn i`;
const inP = String.raw`i \nPu`;
const jnP = String.raw`j \nPu`;
const iOn = String.raw`i \On`;
const jOn = String.raw`j \On`;
const RC = 'Rc(i;j)';
const jP = String.raw`j \Pu`;
const iP = String.raw`i \Pu`;

function add(thm: number, k: number, mids: string[], part: Fill['part'] = 'then') {
  fills.push({ thm, part, k, mids });
}

// ---------- Theorem 8 ----------
{
  const X = String.raw`\Bb{if(i \Pu)}{,}{, j \Pu,}`;
  const T = [X]; // trailing context of last steps differs
  add(8, 6, [E(inP, IPs, Bbe('j \\Pu', [X], [iOn, jOn, RC]))]);
  add(8, 7, [E(inP, Bbe('j \\Pu', [IPs, X], [iOn, IPn, jOn, RC]))]);
  add(8, 10, [
    E(inP, Bbe('j \\Pu', [IPs], [iOn, IPn, jOn, RC]), X),
    E(inP, Bbe('j \\Pu', [IPs], [IPs, iOn, jOn, RC]), X),
  ]);
  add(8, 11, [E(IPs, inP, Bbe('j \\Pu', [], [iOn, jOn, RC]), X), E(IPs, inP, RC, X)]);
  void T;
}

// ---------- Theorem 9 (R(i), R(j)) ----------
{
  const Ri = 'R(i)', Rj = 'R(j)';
  const J = 'j \\Pu';
  add(9, 3, [E(inP, IPs, Bbe(J, [Ri, Rj], [iOn, jOn, RC, Ri, Rj]))]);
  add(9, 4, [E(inP, Bbe(J, [IPs, Ri, Rj], [iOn, IPn, jOn, RC, Ri, Rj]))]);
  add(9, 6, [
    E(inP, Bbe(J, [IPs, Ri, Rj], [iOn, IPn, jOn, Ri, Rj])),
    E(inP, Bbe(J, [IPs, Ri, Rj], [IPs, iOn, jOn, Ri, Rj])),
  ]);
  add(9, 8, [
    E(inP, IPs, Bbe(J, [Ri, Rj], [iOn, jnP, jOn, Ri, Rj])),
    E(inP, IPs, Bbe(J, [Ri, Rj], [iOn, jnP, Ri, jOn, Rj])),
  ]);
  add(9, 10, [
    E(inP, IPs, Bbe(J, [Ri, Rj], [iOn, jnP, Ri, Rj])),
    E(inP, IPs, Bbe(J, [Ri, Rj], [jnP, iOn, Ri, Rj])),
  ]);
  add(9, 11, [E(IPs, inP, Bbe(J, [Ri, Rj], [iOn, Ri, Rj]))]);
  add(9, 13, [E(IPs, inP, Bbe(J, [Ri, Rj], [Ri, Rj]))]);
}

// ---------- Theorem 12 (Or) ----------
{
  const O = '\\Or';
  const J = 'j \\Pu';
  add(12, 3, [E(inP, IPs, Bbe(J, [O], [iOn, jOn, RC, O]))]);
  add(12, 4, [E(inP, Bbe(J, [IPs, O], [iOn, IPn, jOn, RC, O]))]);
  add(12, 6, [
    E(inP, Bbe(J, [IPs, O], [iOn, IPn, jOn, O])),
    E(inP, Bbe(J, [IPs, O], [IPs, iOn, jOn, O])),
  ]);
}

// ---------- Theorem 13 (symmetry) ----------
{
  const RS = 'Rc(j;i)';
  const J = 'j \\Pu';
  add(13, 2, [
    E(inP, IPs, Bbe(J, [], [iOn, jOn, RC])),
    E(inP, Bbe(J, [IPs], [IPs, iOn, jOn, RC])),
    E(inP, Bbe(J, [IPs], [iOn, IPn, jOn, RC])),
  ]);
  add(13, 4, [
    E(inP, Bbe(J, [IPs], [iOn, IPn, jOn, RS])),
    E(inP, Bbe(J, [IPs], [IPs, iOn, jOn, RS])),
  ]);
  add(13, 5, [E(IPs, inP, Bbe(J, [], [iOn, jOn, RS]))]);
  add(13, 7, [E(IPs, inP, Bbe(J, [], [Bbe('i \\Pu', [], [iOn, jOn, RS])]))]);
}

// ---------- Theorem 19 (m On) ----------
{
  const M = 'm \\On';
  const J = 'j \\Pu';
  add(19, 3, [
    E(inP, IPs, Bbe(J, [M], [iOn, jOn, RC, M])),
    E(inP, Bbe(J, [IPs, M], [IPs, iOn, jOn, RC, M])),
    E(inP, Bbe(J, [IPs, M], [iOn, IPn, jOn, RC, M])),
  ]);
  add(19, 5, [
    E(inP, Bbe(J, [IPs, M], [iOn, IPn, jOn, M, RC])),
    E(inP, Bbe(J, [IPs, M], [IPs, iOn, jOn, M, RC])),
  ]);
  add(19, 6, [E(inP, IPs, Bbe(J, [M], [iOn, M, jOn, RC]))]);
  add(19, 8, [E(IPs, inP, M, Bbe(J, [], [iOn, jOn, RC]))]);
  add(19, 10, [E(IPs, inP, M, RC)]);
}

// ---------- Theorem 25 (Bb m Pc n) ----------
{
  const C1 = '\\Tc c_1', C2 = '\\Tc c_2';
  const MC = 'm \\Pc n';
  const J = 'j \\Pu';
  const BM = Bbe(MC, [C1], [C2]);
  const BMR = Bbe(MC, [RC, C1], [RC, C2]);
  add(25, 2, [E(Bbe(MC, [iP, RC, C1], [iP, C2]))], 'base');
  add(25, 3, [
    E(inP, IPs, Bbe(J, [BM], [iOn, jOn, RC, BM])),
    E(inP, Bbe(J, [IPs, BM], [IPs, iOn, jOn, RC, BM])),
    E(inP, Bbe(J, [IPs, BM], [iOn, IPn, jOn, RC, BM])),
  ]);
  add(25, 5, [
    E(inP, Bbe(J, [IPs, BM], [iOn, IPn, jOn, BMR])),
    E(inP, Bbe(J, [IPs, BM], [IPs, iOn, jOn, BMR])),
    E(inP, IPs, Bbe(J, [BM], [iOn, jOn, BMR])),
  ]);
  add(25, 9, [
    E(IPs, Bbe(J, [inP, BM], [Bbe(MC, [inP, jnP, RC, C1], [inP, jnP, iOn, jOn, RC, C2])])),
  ]);
  add(25, 11, [E(IPs, inP, Bbe(J, [BM], [jnP, BMR]))]);
  add(25, 14, [E(IPs, inP, Bbe(J, [Bbe(MC, [jP, RC, C1], [jP, C2])], [BMR]))]);
  add(25, 15, [E(IPs, inP, Bbe(J, [jP, BMR], [BMR]))]);
  add(25, 17, [E(IPs, inP, BMR)]);
}

// ---------- Theorem 42 (Rc(m;n) swap) ----------
{
  const Rmn = 'Rc(m;n)';
  const J = 'j \\Pu';
  add(42, 3, [
    E(inP, IPs, Bbe(J, [Rmn], [iOn, jOn, RC, Rmn])),
    E(inP, Bbe(J, [IPs, Rmn], [IPs, iOn, jOn, RC, Rmn])),
    E(inP, Bbe(J, [IPs, Rmn], [iOn, IPn, jOn, RC, Rmn])),
  ]);
  add(42, 5, [
    E(inP, Bbe(J, [IPs, Rmn], [iOn, IPn, jOn, Rmn, RC])),
    E(inP, Bbe(J, [IPs, Rmn], [IPs, iOn, jOn, Rmn, RC])),
  ]);
  add(42, 6, [E(inP, IPs, Bbe(J, [Rmn], [iOn, Rmn, jOn, RC]))]);
  add(42, 8, [E(IPs, inP, Rmn, Bbe(J, [], [iOn, jOn, RC]))]);
  add(42, 10, [E(IPs, inP, Rmn, RC)]);
}

// ---------- Theorems 47/48/49 (flat) ----------
{
  const O = '\\Or';
  add(47, 4, [E(Bbe(iP, [O, RC, inP], [RC, inP]))], 'flat');
  add(48, 6, [E(Bbe(jP, [O, inP, jnP, RC, iP], [inP, jnP, RC, iP]))], 'flat');
  const Q = 'i \\Ps j';
  add(49, 5, [E(inP, RC, Bbe(iP, [iP, Q], [iP, Q]))], 'flat');
}

// ---------- Theorem 51 ----------
{
  const Q = 'i \\Ps j';
  add(51, 0, [E(IPs, inP, Q, RC)]);
  add(51, 5, [E(IPs, inP, Q, jnP, iOn, jOn, RC)]);
  add(51, 7, [
    E(inP, IPs, jnP, iOn, jOn, Q, RC),
    E(inP, jnP, IPs, iOn, jOn, Q, RC),
    E(inP, jnP, iOn, IPn, jOn, Q, RC),
  ]);
  add(51, 9, [
    E(inP, jnP, iOn, IPn, jOn, RC, Q),
    E(inP, jnP, IPs, iOn, jOn, RC, Q),
    E(inP, IPs, jnP, iOn, jOn, RC, Q),
  ]);
}
// ---------- Theorem 49, drop `i Pu` (mirror of s8..s0 chain with j nPu in context) ----------
{
  const Q = 'i \\Ps j';
  const pre = [inP, jnP, RC];
  add(
    49,
    9,
    [
      E(pre, Bbe(iP, [], []), iP, Q),
      E(pre, Bbe(iP, [iP], [iP]), Q),
      E(pre, Bbe(iP, [iP, Q], [iP, Q])),
      E(pre, Bbe(iP, [iP, Q], [Q, iP])),
      E(pre, Bbe(iP, [iP, Q], [Q, jP])),
      E(pre, Bbe(iP, [iP, Q], [jP, Q])),
      E(pre, Bbe(iP, [iP], [jP]), Q),
    ].concat([E(pre, Bbe(iP, [], [jP]), Q)]),
    'flat'
  );
}
// ---------- Theorem 52 ----------
{
  const r = String.raw;
  const Q1 = r`i_1 \Ps i_2`, Q2 = r`j_1 \Ps j_2`;
  const R1 = 'Rc(i_1;j_1)', R2 = 'Rc(i_2;j_2)';
  const IPs1 = r`\In \Ps i_1`;
  const n1 = r`i_1 \nPu`, jn1 = r`j_1 \nPu`;
  const i1On = r`i_1 \On`, j1On = r`j_1 \On`;
  const J1 = r`j_1 \Pu`;
  const BB = (c: string, A: string[], B: string[]) => Bbe(c, A, B);
  add(52, 0, [E(Q1, r`i_1 \Pu`, Q2, R1, R2)], 'base');
  add(52, 5, [E(Q2, Q2, Q1, r`i_2 \Pu`)], 'base');
  add(52, 0, [E(IPs1, n1, Q1, Q2, R1, R2), E(IPs1, Q1, n1, Q2, R1, R2)]);
  add(52, 3, [E(IPs1, Q1, Q2, n1, BB(J1, [J1, R2], [i1On, j1On, R1, R2]))]);
  add(52, 4, [E(IPs1, Q1, n1, Q2, BB(J1, [J1, R2], [jn1, i1On, j1On, R1, R2]))]);
  // generated by probe-ch18-52.ts
  const genPath = 'engine/scripts/out/fills52.json';
  const gen = (fs.existsSync(genPath) ? JSON.parse(fs.readFileSync(genPath, 'utf8')) : {}) as Record<string, string[]>;
  for (const [k, mids] of Object.entries(gen)) add(52, Number(k), mids);
}