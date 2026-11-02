import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const bbc = (cond: string) => String.raw`\Bb{${cond}}{,\Ot n,}{,t \Od n,}`;
const BB = bbc(String.raw`m \Ps m_1`);
const W = (T: string, F: string, X = '') => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${X}${TAILB},`;
const T = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,t \Od n`;
const X = String.raw`m_1 \Os,`;

// F17 : s17 -> s18 : drop m1 Pu, m Pu
const F = (...a: string[]) => a.join(',');
const Fs = [
  F(String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`t \Ob m`, String.raw`m_1 \Pc j`, String.raw`m_1 \Pu`, String.raw`m \Pu`, BB, String.raw`m \Os`),
  F(String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`t \Ob m`, String.raw`m_1 \Pu`, String.raw`m_1 \Pc j`, String.raw`m \Pu`, BB, String.raw`m \Os`),
  F(String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`m_1 \Pu`, String.raw`t \Ob m`, String.raw`m_1 \Pc j`, String.raw`m \Pu`, BB, String.raw`m \Os`),
  F(String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`t \Ob m`, String.raw`m_1 \Pc j`, String.raw`m \Pu`, BB, String.raw`m \Os`),
  F(String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`t \Ob m`, String.raw`m \Pu`, String.raw`m_1 \Pc j`, BB, String.raw`m \Os`),
  F(String.raw`i \nPu`, String.raw`i \Ob m_1`, String.raw`t \Ob m`, String.raw`m_1 \Pc j`, BB, String.raw`m \Os`),
];
// note: Fs[2]->Fs[3] drops m1 Pu next to i Ob m1 (reverse subnode-target-null)
// fix: Fs[2] must be [i Ob m1, m1 Pu, ...] then drop gives Fs[3]
runPath('f17', Fs.map((f) => W(T, f, X)));
