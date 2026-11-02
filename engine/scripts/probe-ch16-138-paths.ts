/**
 * Mid-paths for the 13 failing hops of Rules_of_Relationship_of_Subnode::138
 * (key N = theorem id rules-of-relationship-of-subnode-136-ibjbift, i.e. id+2).
 * Each path is the FULL list of states [step k, mid_1 ... mid_n, step k+1]; endpoints are checked
 * against proof-steps-table.json by probe-ch16-138-verify.ts.
 */
const L = (...a: string[]) => a.join(',');
const R = String.raw;
const bb = (c: string, t: string, f: string) => R`\Bb{${c}}{,${t},}{,${f},}`;

// shared atoms
const NI = R`i \nPu`, NT = R`t \nPu`, PSI = R`i \Ps i`;
const OBI = R`i \Ob m_1`, OBT = R`t \Ob m`;
const PC = R`m_1 \Pc j`, M1 = R`m_1 \Os`, MO = R`m \Os`;
const OD = R`t \Od n`, OT = R`\Ot n`;
const C1 = R`\Tc c_1`, C2 = R`\Tc c_2`;
const Z = bb(R`n \Pu`, L(R`n \Os`, C1), L(R`n \Os`, C2)); // Bb{n Pu}{n Os,c1}{n Os,c2}
const bbm = (cond: string, ta = OT, fa = OD) => bb(cond, ta, fa); // Bb{cond}{Ot n}{t Od n}

/** ,Bb{t Pu}{T}{F}, X Z, */
const W = (T: string, F: string, X = '') => R`,\Bb{t \Pu}{,${T},}{,${F},},${X}${Z},`;
/** ,i Pb j, Bb{t Pu}{T}{F}, tail */
const TOP = (T: string, F: string, tail = '') => R`,i \Pb j,\Bb{t \Pu}{,${T},}{,${F},},${tail ? tail + ',' : ''}`;

export const paths: Record<string, { fail: number; states: string[]; note: string }> = {};

// ---------------------------------------------------------------- s6 -> s7
{
  const T = L(NI, OBI, PC, M1, OD);
  const BBM = bbm(R`m \Pc j`);
  const F0 = L(NI, OBI, PC, M1, OBT, BBM, MO);
  const F1 = L(NI, OBI, PC, OBT, M1, BBM, MO);
  const F2 = L(NI, OBI, OBT, PC, M1, BBM, MO);
  const F3 = L(NI, OBI, OBT, PC, bbm(R`m \Pc j`, L(M1, OT), L(M1, OD)), MO);
  const F3a = L(NI, OBI, OBT, PC, bbm(R`m \Pc j`, L(OT, M1), L(M1, OD)), MO);
  const F3b = L(NI, OBI, OBT, PC, bbm(R`m \Pc j`, L(OT, M1), L(OD, M1)), MO);
  const F4 = L(NI, OBI, OBT, PC, BBM, M1, MO);
  const F5 = L(NI, OBI, OBT, PC, BBM, MO, M1);
  paths['s6'] = {
    fail: 6,
    note: 'swap-subnode-release, conn-51, Os into Bb (conn-20), per-arm swaps, equiv-code-dist, swap-release-release',
    states: [F0, F1, F2, F3, F3a, F3b, F4, F5].map((f) => W(T, f)),
  };
}

// ---------------------------------------------------------------- s7 -> s8
{
  const T0 = L(NI, OBI, PC, M1, OD);
  const T1 = L(NI, OBI, PC, OD, M1);
  const T2 = L(NI, OBI, PC, OD);
  const F = (c: string, tail: string[]) => L(NI, OBI, OBT, PC, bbm(c), ...tail);
  paths['s7'] = {
    fail: 7,
    note: 'Pc right-subst under Bb (DERIVED matchesPcRightSubstInBb), swap-id-release, equiv-code-dist (outer Bb)',
    states: [
      W(T0, F(R`m \Pc j`, [MO, M1])),
      W(T0, F(R`m \Pc m_1`, [MO, M1])),
      W(T1, F(R`m \Pc m_1`, [MO, M1])),
      W(T2, F(R`m \Pc m_1`, [MO]), M1 + ','),
    ],
  };
}

// ---------------------------------------------------------------- s10 -> s11
{
  const T = L(NI, OBI, PC, OD);
  const BB = bbm(R`m \Pc m_1`);
  const X = M1 + ',';
  const On = R`m \On`;
  paths['s10'] = {
    fail: 10,
    note: 'reverse thm-Ps-reflexive, reverse release-next, subnode-target-null x2',
    states: [
      L(NI, PSI, OBI, OBT, PC, BB, On, MO),
      L(NI, OBI, OBT, PC, BB, On, MO),
      L(NI, OBI, OBT, PC, BB, MO),
      L(NI, OBI, R`m_1 \Pu`, OBT, PC, BB, MO),
      L(NI, OBI, R`m_1 \Pu`, OBT, R`m \Pu`, PC, BB, MO),
    ].map((f) => W(T, f, X)),
  };
}

// ---------------------------------------------------------------- s17 -> s18
{
  const T = L(NI, OBI, PC, OD);
  const BB = bbm(R`m \Ps m_1`);
  const X = M1 + ',';
  const U1 = R`m_1 \Pu`, U = R`m \Pu`;
  paths['s17'] = {
    fail: 17,
    note: 'bubble Pu left (conn-74, null-27), drop via reverse subnode-target-null, x2',
    states: [
      L(NI, OBI, OBT, PC, U1, U, BB, MO),
      L(NI, OBI, OBT, U1, PC, U, BB, MO),
      L(NI, OBI, U1, OBT, PC, U, BB, MO),
      L(NI, OBI, OBT, PC, U, BB, MO),
      L(NI, OBI, OBT, U, PC, BB, MO),
      L(NI, OBI, OBT, PC, BB, MO),
    ].map((f) => W(T, f, X)),
  };
}

// ---------------------------------------------------------------- s18 -> s19
{
  const T = L(NI, OBI, PC, OD);
  const X = M1 + ',';
  const c = R`m \Ps m_1`;
  const pre = [NI, OBI, OBT];
  paths['s18'] = {
    fail: 18,
    note: 'push Pc into Bb arms (DERIVED matchesAtomIntoRelBbTrailing), conn-47/50 per arm, equiv-code-dist (inner Bb)',
    states: [
      L(...pre, PC, bbm(c), MO),
      L(...pre, bbm(c, L(PC, OT), L(PC, OD)), MO),
      L(...pre, bbm(c, L(OT, PC), L(PC, OD)), MO),
      L(...pre, bbm(c, L(OT, PC), L(OD, PC)), MO),
      L(...pre, bbm(c), PC, MO),
    ].map((f) => W(T, f, X)),
  };
}

// ---------------------------------------------------------------- s20 -> s21
{
  const T = L(NI, OBI, PC, OD);
  const X = M1 + ',';
  paths['s20'] = {
    fail: 20,
    note: 'swap-subnode-subnode, subnode-identical-dist (Bls cond m Ps m1 -> t Ps i), swap back, identical-7 flip',
    states: [
      L(NT, NI, OBI, OBT, bbm(R`m \Ps m_1`), PC, MO),
      L(NT, NI, OBT, OBI, bbm(R`m \Ps m_1`), PC, MO),
      L(NT, NI, OBT, OBI, bbm(R`t \Ps i`), PC, MO),
      L(NT, NI, OBI, OBT, bbm(R`t \Ps i`), PC, MO),
      L(NT, NI, OBI, OBT, bbm(R`i \Ps t`), PC, MO),
    ].map((f) => W(T, f, X)),
  };
}

// ---------------------------------------------------------------- s25 -> s26
{
  const C0 = R`t \Ps i`, Ci = R`i \Ps t`;
  const X = M1 + ',';
  const Ta = L(NI, PSI, OBI, PC, OD);
  const Tb = L(NI, OBI, PC, OD);
  const Tb2 = L(NI, OBI, PC, OD, M1);
  const Tc = L(NI, OBI, PC, M1, OD);
  const Fa = L(NI, OBI, OBT, bbm(C0), MO, PC);
  const Fa1 = L(NI, OBI, OBT, bbm(Ci), MO, PC);
  const Fc = L(NI, OBI, OBT, bbm(Ci), MO, PC, M1);
  const Fd = L(NI, OBI, OBT, bbm(Ci), PC, MO, M1);
  const Fe = L(NI, OBI, OBT, bbm(Ci), PC, M1, MO);
  const blk = (arm: string) => L(arm, PC, M1, MO);
  const A = (ta: string, fa: string) => L(NI, OBI, OBT, bbm(Ci, ta, fa));
  paths['s25'] = {
    fail: 25,
    note: 'reverse Ps-reflexive, flip cond, push m1 Os into outer arms (equiv-code-dist), Os/Pc swaps, block into inner Bb arms (equiv-code-dist), bubble to front, pull block (DERIVED matchesCommonArmFactor), swap Ob right',
    states: [
      W(Ta, Fa, X),
      W(Tb, Fa, X),
      W(Tb, Fa1, X),
      W(Tb2, Fc, ''),
      W(Tc, Fc, ''),
      W(Tc, Fd, ''),
      W(Tc, Fe, ''),
      W(Tc, A(blk(OT), blk(OD)), ''),
      W(Tc, A(L(PC, OT, M1, MO), L(OD, PC, M1, MO)), ''),
      W(Tc, A(L(PC, OT, M1, MO), L(PC, OD, M1, MO)), ''),
      W(Tc, A(L(PC, M1, OT, MO), L(PC, OD, M1, MO)), ''),
      W(Tc, A(L(PC, M1, OT, MO), L(PC, M1, OD, MO)), ''),
      W(Tc, A(L(PC, M1, MO, OT), L(PC, M1, OD, MO)), ''),
      W(Tc, A(L(PC, M1, MO, OT), L(PC, M1, MO, OD)), ''),
      W(Tc, L(NI, OBI, OBT, PC, M1, MO, bbm(Ci)), ''),
      W(Tc, L(NI, OBI, PC, OBT, M1, MO, bbm(Ci)), ''),
      W(Tc, L(NI, OBI, PC, M1, OBT, MO, bbm(Ci)), ''),
    ],
  };
}

// ---------------------------------------------------------------- s32 -> s33
{
  const NNU = R`n \nPu`, NU = R`n \Pu`;
  const IN = (a: string, b: string) => bb(R`i \Ps t`, a, b);
  paths['s32'] = {
    fail: 32,
    note: 'id-not-null (t Od n), temp-null thm ops-3 (Ot n), id-not-null: one leaf per hop',
    states: [
      TOP(OD, IN(OT, OD), Z),
      TOP(L(OD, NNU), IN(OT, OD), Z),
      TOP(L(OD, NNU), IN(L(OT, NU), OD), Z),
      TOP(L(OD, NNU), IN(L(OT, NU), L(OD, NNU)), Z),
    ],
  };
  const NOS = R`n \Os`;
  paths['s33'] = {
    fail: 33,
    note: 'equiv-code-dist: push Bb{n Pu} into outer arms, then into inner arms (two hops)',
    states: [
      TOP(L(OD, NNU), IN(L(OT, NU), L(OD, NNU)), Z),
      TOP(L(OD, NNU, Z), L(IN(L(OT, NU), L(OD, NNU)), Z)),
      TOP(L(OD, NNU, Z), IN(L(OT, NU, Z), L(OD, NNU, Z))),
    ],
  };
  paths['s34'] = {
    fail: 34,
    note: 'collapse Bb{n Pu} leaf by leaf (DERIVED matchesNestedNullFocus x3)',
    states: [
      TOP(L(OD, NNU, Z), IN(L(OT, NU, Z), L(OD, NNU, Z))),
      TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, Z), L(OD, NNU, Z))),
      TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, Z))),
      TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, NOS, C2))),
    ],
  };
  paths['s35'] = {
    fail: 35,
    note: 'reverse id-not-null / ops-3 / id-not-null: drop n nPu, n Pu, n nPu',
    states: [
      TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, NOS, C2))),
      TOP(L(OD, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, NOS, C2))),
      TOP(L(OD, NOS, C2), IN(L(OT, NOS, C1), L(OD, NNU, NOS, C2))),
      TOP(L(OD, NOS, C2), IN(L(OT, NOS, C1), L(OD, NOS, C2))),
    ],
  };
  paths['s36'] = {
    fail: 36,
    note: 'create-id / create-temp / create-id: drop Od,Os / Ot,Os / Od,Os sandwiches one leaf per hop',
    states: [
      TOP(L(OD, NOS, C2), IN(L(OT, NOS, C1), L(OD, NOS, C2))),
      TOP(C2, IN(L(OT, NOS, C1), L(OD, NOS, C2))),
      TOP(C2, IN(C1, L(OD, NOS, C2))),
      TOP(C2, IN(C1, C2)),
    ],
  };
}

// ---------------------------------------------------------------- s46 -> s47
{
  const TNPSI = R`t \nPs i`, INPST = R`i \nPs t`, TU = R`t \Pu`;
  const bbI = bb(R`i \Ps t`, C1, C2);
  const bbT = bb(R`t \Ps i`, C1, C2);
  const PB = R`i \Pb j`;
  const T = (Tt: string, F: string) => R`,${PB},\Bb{t \Pu}{,${Tt},}{,${F},},`;
  paths['s46'] = {
    fail: 46,
    note: 'identical-7 flip, null-44 swap, reverse identical-69, identical-9, reverse operators-24, reverse null-52, reverse null-20 (factor i nPu), reverse subnode-6',
    states: [
      T(L(NI, TU, INPST, C2), L(NI, bbT)),
      T(L(NI, TU, INPST, C2), L(NI, bbI)),
      T(L(TU, NI, INPST, C2), L(NI, bbI)),
      T(L(TU, NI, INPST, bbI), L(NI, bbI)),
      T(L(TU, NI, TNPSI, bbI), L(NI, bbI)),
      T(L(TU, NI, bbI), L(NI, bbI)),
      T(L(NI, bbI), L(NI, bbI)),
      R`,${PB},${NI},\Bb{t \Pu}{,${bbI},}{,${bbI},},`,
      R`,${PB},\Bb{t \Pu}{,${bbI},}{,${bbI},},`,
    ],
  };
}
