import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const bbc = (cond: string, ta = String.raw`\Ot n`, fa = String.raw`t \Od n`) => String.raw`\Bb{${cond}}{,${ta},}{,${fa},}`;
const W = (T: string, F: string, X = '') => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${X}${TAILB},`;
const T = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,t \Od n`;
const X = String.raw`m_1 \Os,`;
const F = (...a: string[]) => a.join(',');
const NT = String.raw`t \nPu`, NI = String.raw`i \nPu`;
const OBI = String.raw`i \Ob m_1`, OBT = String.raw`t \Ob m`;
const PC = String.raw`m_1 \Pc j`;
const MO = String.raw`m \Os`;

// F20 : s20 -> s21 : Bb{m Ps m_1} -> Bb{i Ps t}
const Fs = [
  F(NT, NI, OBI, OBT, bbc(String.raw`m \Ps m_1`), PC, MO),
  F(NT, NI, OBT, OBI, bbc(String.raw`m \Ps m_1`), PC, MO),
  F(NT, NI, OBT, OBI, bbc(String.raw`t \Ps i`), PC, MO),
  F(NT, NI, OBI, OBT, bbc(String.raw`t \Ps i`), PC, MO),
  F(NT, NI, OBI, OBT, bbc(String.raw`i \Ps t`), PC, MO),
];
runPath('f20', Fs.map((f) => W(T, f, X)));
