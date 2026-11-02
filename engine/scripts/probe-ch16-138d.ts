import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const bbc = (cond: string) => String.raw`\Bb{${cond}}{,\Ot n,}{,t \Od n,}`;
const BB = bbc(String.raw`m \Pc m_1`);
const W = (T: string, F: string, X = '') => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${X}${TAILB},`;
const T = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,t \Od n`;
const X = String.raw`m_1 \Os,`;

// F10 : s10 -> s11
const Fa = String.raw`i \nPu,i \Ps i,i \Ob m_1,t \Ob m,m_1 \Pc j,${BB},m \On,m \Os`;
const Fb = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${BB},m \On,m \Os`;
const Fc = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${BB},m \Os`;
const Fd = String.raw`i \nPu,i \Ob m_1,m_1 \Pu,t \Ob m,m_1 \Pc j,${BB},m \Os`;
const Fe = String.raw`i \nPu,i \Ob m_1,m_1 \Pu,t \Ob m,m \Pu,m_1 \Pc j,${BB},m \Os`;
runPath('f10', [W(T, Fa, X), W(T, Fb, X), W(T, Fc, X), W(T, Fd, X), W(T, Fe, X)]);
