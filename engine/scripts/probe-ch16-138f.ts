import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const bbc = (cond: string, ta = String.raw`\Ot n`, fa = String.raw`t \Od n`) => String.raw`\Bb{${cond}}{,${ta},}{,${fa},}`;
const W = (T: string, F: string, X = '') => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${X}${TAILB},`;
const T = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,t \Od n`;
const X = String.raw`m_1 \Os,`;
const F = (...a: string[]) => a.join(',');
const pre = [String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`t \Ob m`];
const PC = String.raw`m_1 \Pc j`;
const OT = String.raw`\Ot n`;
const OD = String.raw`t \Od n`;
const c = String.raw`m \Ps m_1`;
const MO = String.raw`m \Os`;

// F18 : s18 -> s19 : move m_1 Pc j past Bb{m Ps m_1}
const Fs = [
  F(...pre, PC, bbc(c), MO),
  F(...pre, bbc(c, F(PC, OT), F(PC, OD)), MO),
  F(...pre, bbc(c, F(OT, PC), F(PC, OD)), MO),
  F(...pre, bbc(c, F(OT, PC), F(OD, PC)), MO),
  F(...pre, bbc(c), PC, MO),
];
runPath('f18', Fs.map((f) => W(T, f, X)));
