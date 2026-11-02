import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const bbc = (cond: string, ta = String.raw`\Ot n`, fa = String.raw`t \Od n`) => String.raw`\Bb{${cond}}{,${ta},}{,${fa},}`;
const W = (T: string, F: string, X = '') => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${X}${TAILB},`;
const L = (...a: string[]) => a.join(',');
const NI = String.raw`i \nPu`, PSI = String.raw`i \Ps i`;
const OBI = String.raw`i \Ob m_1`, OBT = String.raw`t \Ob m`;
const PC = String.raw`m_1 \Pc j`, M1 = String.raw`m_1 \Os`, MO = String.raw`m \Os`;
const OD = String.raw`t \Od n`, OT = String.raw`\Ot n`;
const C0 = String.raw`t \Ps i`, C1 = String.raw`i \Ps t`;
const X = String.raw`m_1 \Os,`;

// F25 : s25 -> s26
const Ta = L(NI, PSI, OBI, PC, OD);
const Tb = L(NI, OBI, PC, OD);
const Tb2 = L(NI, OBI, PC, OD, M1);
const Tc = L(NI, OBI, PC, M1, OD);
const Fa = L(NI, OBI, OBT, bbc(C0), MO, PC);
const Fb = L(NI, OBI, OBT, bbc(C0), MO, PC, M1);
const Fc = L(NI, OBI, OBT, bbc(C1), MO, PC, M1);
const Fd = L(NI, OBI, OBT, bbc(C1), PC, MO, M1);
const Fe = L(NI, OBI, OBT, bbc(C1), PC, M1, MO);
const blk = (arm: string) => L(arm, PC, M1, MO);
const Ff = L(NI, OBI, OBT, bbc(C1, blk(OT), blk(OD)));
const Fg = L(NI, OBI, OBT, bbc(C1, L(PC, OT, M1, MO), L(OD, PC, M1, MO)));
const Fg2 = L(NI, OBI, OBT, bbc(C1, L(PC, OT, M1, MO), L(PC, OD, M1, MO)));
const Fh = L(NI, OBI, OBT, bbc(C1, L(PC, M1, OT, MO), L(PC, OD, M1, MO)));
const Fh2 = L(NI, OBI, OBT, bbc(C1, L(PC, M1, OT, MO), L(PC, M1, OD, MO)));
const Fi = L(NI, OBI, OBT, bbc(C1, L(PC, M1, MO, OT), L(PC, M1, OD, MO)));
const Fi2 = L(NI, OBI, OBT, bbc(C1, L(PC, M1, MO, OT), L(PC, M1, MO, OD)));
const Fj = L(NI, OBI, OBT, PC, M1, MO, bbc(C1));
const Fk = L(NI, OBI, PC, OBT, M1, MO, bbc(C1));
const Fl = L(NI, OBI, PC, M1, OBT, MO, bbc(C1));

runPath('f25', [
  W(Ta, Fa, X),
  W(Tb, Fa, X),
  W(Tb, Fc.replace(/,m_1 \\Os,\\Ot n/, ''), X) && W(Tb, L(NI, OBI, OBT, bbc(C1), MO, PC), X),
  W(Tb2, Fc, ''),
  W(Tc, Fc, ''),
  W(Tc, Fd, ''),
  W(Tc, Fe, ''),
  W(Tc, Ff, ''),
  W(Tc, Fg, ''),
  W(Tc, Fg2, ''),
  W(Tc, Fh, ''),
  W(Tc, Fh2, ''),
  W(Tc, Fi, ''),
  W(Tc, Fi2, ''),
  W(Tc, Fj, ''),
  W(Tc, Fk, ''),
  W(Tc, Fl, ''),
]);
