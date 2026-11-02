/**
 * Round 2 mid-path fills for Recursive_Function_Rc (ch18): theorems 52 (later steps), 53, 54, 57.
 * Step indices refer to the current extracted steps (after round 1 was applied).
 * Round 1 fills live in ch18-fills-r1.ts (already applied).
 */
import { E, Bb, IPs, IPn, inP, jnP, iOn, jOn, RC, jP, iP, permMids, swapStates } from './ch18-notation';
import type { Fill } from './ch18-notation';

export const fills: Fill[] = [];
export type { Fill };

function add(thm: number, k: number, mids: string[], part: Fill['part'] = 'then', proof = 0) {
  fills.push({ thm, part, k, mids, proof });
}
const r = String.raw;

// ---------- Theorem 57 (i Pc j) ----------
{
  const PC = r`i \Pc j`;
  const J = jP;
  add(57, 0, [E(IPs, inP, PC, RC)]);
  add(57, 2, [E(IPs, inP, PC, Bb(J, [], [iOn, jOn, RC]))]);
  add(57, 3, [E(IPs, inP, Bb(J, [PC], [iOn, PC, jOn, RC]))]);
  add(57, 4, [
    E(inP, IPs, Bb(J, [PC], [iOn, jOn, PC, RC])),
    E(inP, Bb(J, [IPs, PC], [IPs, iOn, jOn, PC, RC])),
    E(inP, Bb(J, [IPs, PC], [iOn, IPn, jOn, PC, RC])),
  ]);
  add(57, 6, [
    E(inP, Bb(J, [IPs, PC], [iOn, IPn, jOn, RC, PC])),
    E(inP, Bb(J, [IPs, PC], [IPs, iOn, jOn, RC, PC])),
    E(inP, IPs, Bb(J, [PC], [iOn, jOn, RC, PC])),
  ]);
}

// ---------- Theorem 54, proof 1 (i-induction) ----------
{
  const Rk = 'Rc(i;k)';
  const kP = r`k \Pu`;
  const A = [Rk, RC, jP, kP];
  const B = [iOn, jOn, Rk, RC, jP, kP];
  add(54, 7, [
    E(inP, IPs, Bb(jP, A, [iOn, jOn, RC, Rk, jP, kP])),
    E(inP, Bb(jP, [IPs, ...A], [IPs, iOn, jOn, RC, Rk, jP, kP])),
    E(inP, Bb(jP, [IPs, ...A], [iOn, IPn, jOn, RC, Rk, jP, kP])),
  ], 'then', 1);
  add(54, 9, [
    E(inP, Bb(jP, [IPs, ...A], [iOn, IPn, jOn, Rk, RC, jP, kP])),
    E(inP, Bb(jP, [IPs, ...A], [IPs, ...B])),
  ], 'then', 1);
  add(54, 10, [
    E(IPs, inP, Bb(jP, A, B)),
    E(IPs, Bb(jP, [inP, ...A], [inP, ...B])),
    E(IPs, Bb(jP, [inP, ...A], [jnP, inP, ...B])),
  ], 'then', 1);
  add(54, 12, [E(IPs, inP, Bb(jP, A, [inP, jnP, ...B]))], 'then', 1);
  {
    const ctx = (arm: string[]) => E(inP, IPs, Bb(jP, A, arm));
    add(54, 13, permMids(ctx, [inP, jnP, iOn, jOn, Rk, RC, jP, kP], [inP, iOn, Rk, jnP, jOn, RC, jP, kP]), 'then', 1);
    add(
      54,
      15,
      permMids(ctx, [inP, iOn, Rk, jnP, jOn, RC, jP, kP, kP], [inP, iOn, Rk, kP, jnP, jOn, RC, jP, kP]),
      'then',
      1
    );
    // 54.19: drop false-arm i nPu with outer witness — matchesOuterNpuDropFromArm
  }
}

// ---------- Theorem 54, proof 0 (j-induction) ----------
{
  const Rk = 'Rc(i;k)', Rj = 'Rc(i;j)';
  const kP = r`k \Pu`;
  const IPsj = r`\In \Ps j`, IPnj = r`\In \Pn j`;
  add(54, 10, permMidsFull([IPsj, inP, jnP, iOn, jOn, Rj, Rk, jP, kP], [inP, jnP, iOn, jOn, IPnj, Rj, Rk, jP, kP], IPsj, IPnj, jOn), 'then', 0);
  add(54, 12, [
    E(inP, jnP, iOn, IPsj, jOn, Rk, Rj, jP, kP),
    E(inP, jnP, IPsj, iOn, jOn, Rk, Rj, jP, kP),
    E(inP, IPsj, jnP, iOn, jOn, Rk, Rj, jP, kP),
  ]);
  {
    const ctx = (arm: string[]) => E(IPsj, arm);
    add(54, 14, permMids(ctx, [inP, jnP, iOn, Rk, jOn, Rj, jP, kP], [inP, iOn, Rk, jnP, jOn, Rj, jP, kP]));
    add(54, 16, permMids(ctx, [inP, iOn, Rk, jnP, jOn, Rj, jP, kP, kP], [inP, iOn, Rk, kP, jnP, jOn, Rj, jP, kP]));
  }
  add(54, 20, [
    E(IPsj, Rk, inP, jnP, jP, Rj, kP),
    E(IPsj, Rk, inP, r`\Or`, Rj, kP),
    E(IPsj, Rk, r`\Or`, Rj, kP),
    E(IPsj, Rk, jnP, jP, Rj, kP),
  ]);
  add(54, 21, [E(IPsj, jnP, Rk, Rj, jP, kP)]);
}
/** helper for the j-induction first step: swap IPsj right to meet jOn then convert */
function permMidsFull(from: string[], to: string[], IPsj: string, IPnj: string, jOnn: string): string[] {
  // [IPsj, inP, jnP, iOn, jOn, rest] -> ... -> [inP, jnP, iOn, jOn, IPnj, rest]
  const rest = from.slice(5);
  const a = [inP, IPsj, jnP, iOn, jOnn, ...rest];
  const b = [inP, jnP, IPsj, iOn, jOnn, ...rest];
  const c = [inP, jnP, iOn, IPsj, jOnn, ...rest];
  void to; void IPnj;
  return [a, b, c].map((x) => E(x));
}

// ---------- Theorem 53, proof 0 (i-induction) ----------
{
  const J = jP;
  add(53, 4, [E(IPs, inP, Bb(J, [inP, jP, iOn], [iOn, jOn, RC, inP, iOn]))]);
  add(53, 7, [E(IPs, inP, Bb(J, [inP, iOn, RC, jP, jP], [iOn, jOn, RC, inP, iOn]))]);
  add(53, 8, [
    E(inP, IPs, Bb(J, [inP, iOn, RC, jP], [iOn, jOn, RC, inP, iOn])),
    E(inP, Bb(J, [IPs, inP, iOn, RC, jP], [IPs, iOn, jOn, RC, inP, iOn])),
    E(inP, Bb(J, [IPs, inP, iOn, RC, jP], [iOn, IPn, jOn, RC, inP, iOn])),
  ]);
  // s10: pull IPn out of both arms
  {
    const Tf = [IPs, inP, iOn, RC, jP];
    const Af = [iOn, jOn, IPn, inP, iOn, RC, jP];
    const mids: string[] = [];
    const ctx = (T: string[], Aa: string[]) => E(inP, Bb(J, T, Aa));
    // true arm: IPs -> IPn
    const tStates = [
      [inP, IPs, iOn, RC, jP],
      [inP, iOn, IPn, RC, jP],
      [inP, IPn, iOn, RC, jP],
      [IPn, inP, iOn, RC, jP],
    ];
    // convert in true arm one step at a time (A unchanged)
    for (const T of tStates) mids.push(ctx(T, Af));
    // else arm: IPn to the front
    const aStates = swapStates(Af, [IPn, iOn, jOn, inP, iOn, RC, jP]).slice(1);
    for (const Aa of aStates) mids.push(ctx([IPn, inP, iOn, RC, jP], Aa));
    mids.push(E(inP, IPn, Bb(J, [inP, iOn, RC, jP], [iOn, jOn, inP, iOn, RC, jP])));
    add(53, 10, mids);
    void Tf;
  }
  {
    const ctx = (Aa: string[]) => E(IPn, inP, Bb(J, [inP, iOn, RC, jP], Aa));
    add(53, 12, permMids(ctx, [jnP, iOn, jOn, inP, iOn, RC, jP], [iOn, inP, jnP, iOn, jOn, RC, jP]));
    // 53.14: drop false-arm i nPu with outer witness — matchesOuterNpuDropFromArm
    add(53, 15, [ctx([jnP, iOn, RC, jP])]);
  }
  add(53, 16, [E(IPn, Bb(J, [inP, inP, iOn, RC, jP], [inP, iOn, RC, jP]))]);
  {
    const mids = [
      E(inP, IPn, inP, iOn, RC, jP),
      E(inP, inP, IPn, iOn, RC, jP),
      E(inP, inP, iOn, IPn, RC, jP),
      E(inP, inP, IPs, iOn, RC, jP),
    ];
    add(53, 20, mids);
  }
}

// ---------- Theorem 53, proof 1 (j-induction) ----------
{
  const IPsj = r`\In \Ps j`, IPnj = r`\In \Pn j`;
  const O = r`\Or`;
  add(53, 1, [E(inP, jP, iOn)], 'base', 1);
  add(53, 6, [E(IPsj, jnP, Bb(iP, [O, iOn, jOn, RC, inP, iOn], [iOn, jOn, RC, inP, iOn]))], 'then', 1);
  add(
    53,
    8,
    [
      E(jnP, IPsj, inP, iOn, jOn, RC, inP, iOn),
      E(jnP, inP, IPsj, iOn, jOn, RC, inP, iOn),
      E(jnP, inP, iOn, IPsj, jOn, RC, inP, iOn),
    ],
    'then',
    1
  );
  add(
    53,
    10,
    [
      E(jnP, inP, iOn, IPsj, jOn, inP, iOn, RC, jP),
      E(jnP, inP, IPsj, iOn, jOn, inP, iOn, RC, jP),
      E(jnP, IPsj, inP, iOn, jOn, inP, iOn, RC, jP),
    ],
    'then',
    1
  );
  add(53, 11, [E(IPsj, jnP, inP, iOn, inP, jOn, iOn, RC, jP)], 'then', 1);
  {
    const ctx = (arm: string[]) => E(IPsj, arm);
    add(53, 12, permMids(ctx, [jnP, inP, iOn, inP, iOn, jOn, RC, jP], [inP, iOn, inP, jnP, iOn, jOn, RC, jP]), 'then', 1);
    add(53, 14, [E(IPsj, inP, inP, iOn, jnP, RC, jP)], 'then', 1);
    add(53, 15, [E(IPsj, inP, jnP, iOn, RC, jP), E(IPsj, jnP, inP, iOn, RC, jP)], 'then', 1);
    void IPnj;
  }
}

// ---------- Theorem 52, later steps ----------
{
  const Q1 = r`i_1 \Ps i_2`, Q2 = r`j_1 \Ps j_2`;
  const R1 = 'Rc(i_1;j_1)', R2 = 'Rc(i_2;j_2)';
  const IPs1 = r`\In \Ps i_1`, IPn1 = r`\In \Pn i_1`;
  const n1 = r`i_1 \nPu`, jn1 = r`j_1 \nPu`, n2 = r`i_2 \nPu`, jn2 = r`j_2 \nPu`;
  const i1On = r`i_1 \On`, j1On = r`j_1 \On`, i2On = r`i_2 \On`, j2On = r`j_2 \On`;
  const J1 = r`j_1 \Pu`;
  const j2P = r`j_2 \Pu`;
  const Z = [Q1, Q2, R1, R2, Q1, Q2];
  // s67
  {
    const ctx = (T: string[], A: string[]) => E(n1, Bb(J1, T, A));
    const T = [IPs1, Q1, Q2];
    add(52, 67, [
      ctx(T, [i1On, i2On, j1On, IPn1, j2On, ...Z]),
      ctx(T, [i1On, i2On, IPn1, j1On, j2On, ...Z]),
      ctx(T, [i1On, IPn1, i2On, j1On, j2On, ...Z]),
      ctx(T, [IPs1, i1On, i2On, j1On, j2On, ...Z]),
    ]);
  }
  // s68
  {
    const ctx = (A: string[]) => E(n1, IPs1, Bb(J1, [Q1, Q2], A));
    add(
      52,
      68,
      permMids(ctx, [i1On, i2On, j1On, j2On, Q1, Q2, R1, R2, Q1, Q2], [Q1, Q2, i1On, i2On, j1On, j2On, R1, R2, Q1, Q2])
    );
  }
  // s69
  {
    const tail = [i1On, i2On, j1On, j2On, R1, R2, Q1, Q2];
    const A0 = [Q1, Q2, ...tail];
    const ctx = (T: string[], A: string[]) => E(IPs1, Bb(J1, T, A));
    const fwd = [
      [n2, jn2, Q1, Q2],
      [n2, Q1, jn2, Q2],
      [Q1, n2, jn2, Q2],
      [Q1, n1, jn2, Q2],
      [Q1, n1, Q2, jn2],
      [Q1, n1, Q2, jn1],
      [n1, Q1, Q2, jn1],
      [n1, Q1, jn1, Q2],
      [n1, jn1, Q1, Q2],
    ];
    const mids: string[] = [
      E(IPs1, n1, Bb(J1, [Q1, Q2], A0)),
      ctx([n1, Q1, Q2], [n1, ...A0]),
      ctx([n1, Q1, Q2], [jn1, n1, ...A0]),
      ctx([n1, Q1, Q2], [n1, jn1, ...A0]),
      ctx([Q1, n1, Q2], [n1, jn1, ...A0]),
    ];
    for (let q = fwd.length - 2; q >= 1; q--) mids.push(ctx([Q1, n1, Q2], [...fwd[q]!, ...tail]));
    add(52, 69, mids);
  }
  // s70, s71
  {
    const ctx = (A: string[]) => E(IPs1, Bb(J1, [Q1, n1, Q2], A));
    add(
      52,
      70,
      permMids(
        ctx,
        [n2, jn2, Q1, Q2, i1On, i2On, j1On, j2On, R1, R2, Q1, Q2],
        [Q1, Q2, i1On, j1On, n2, jn2, i2On, j2On, R1, R2, Q1, Q2]
      )
    );
    add(
      52,
      71,
      permMids(
        ctx,
        [Q1, Q2, i1On, j1On, n2, jn2, i2On, j2On, R1, R2, Q1, Q2],
        [Q1, Q2, i1On, j1On, R1, n2, jn2, i2On, j2On, R2, Q1, Q2]
      )
    );
    add(
      52,
      73,
      permMids(
        ctx,
        [Q1, Q2, i1On, j1On, R1, n2, jn2, R2, Q1, Q2],
        [Q1, n2, Q2, jn2, i1On, j1On, R1, R2, Q1, Q2]
      )
    );
    add(52, 74, [ctx([Q1, n1, Q2, jn2, i1On, j1On, R1, R2, Q1, Q2])]);
  }
  // s75
  {
    const rest = [i1On, j1On, R1, R2, Q1, Q2];
    const ctx = (T: string[], A: string[]) => E(IPs1, Bb(J1, T, A));
    add(52, 75, [
      ctx([n1, Q1, Q2], [Q1, n1, Q2, jn1, ...rest]),
      ctx([n1, Q1, Q2], [n1, Q1, Q2, jn1, ...rest]),
      ctx([n1, Q1, Q2], [n1, Q1, jn1, Q2, ...rest]),
      ctx([n1, Q1, Q2], [n1, jn1, Q1, Q2, ...rest]),
      ctx([n1, Q1, Q2], [jn1, n1, Q1, Q2, ...rest]),
      ctx([n1, Q1, Q2], [n1, Q1, Q2, ...rest]),
      E(IPs1, n1, Bb(J1, [Q1, Q2], [Q1, Q2, ...rest])),
    ]);
  }
  // s76
  {
    const B = [Q1, Q2, i1On, j1On, R1, R2, Q1, Q2];
    const ctx = (T: string[]) => E(n1, IPs1, Bb(J1, T, B));
    add(52, 76, [ctx([Q1, Q1, Q2]), ctx([Q1, Q1, Q2, Q2])]);
  }
  // s81
  {
    const B = [Q1, Q2, i1On, j1On, R1, R2, Q1, Q2];
    const ctx = (T: string[]) => E(n1, IPs1, Bb(J1, T, B));
    add(52, 81, [
      ctx([Q1, Q2, J1, R2, Q1, Q2]),
      ctx([Q1, J1, Q2, R2, Q1, Q2]),
      ctx([J1, Q1, Q2, R2, Q1, Q2]),
    ]);
    void j2P;
  }
  // s83
  {
    const bb = Bb(J1, [], [i1On, j1On, R1]);
    add(52, 83, [
      E(n1, IPs1, Q1, Q2, bb, R2, Q1, Q2),
      E(IPs1, n1, Q1, Q2, bb, R2, Q1, Q2),
      E(IPs1, Q1, n1, Q2, bb, R2, Q1, Q2),
    ]);
  }
  // s85
  add(52, 85, [E(IPs1, Q1, n1, Q2, R1, R2, Q1, Q2), E(IPs1, n1, Q1, Q2, R1, R2, Q1, Q2)]);
}
