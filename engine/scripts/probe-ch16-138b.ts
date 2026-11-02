import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const bbc = (cond: string) => String.raw`\Bb{${cond}}{,\Ot n,}{,t \Od n,}`;
const BBM = bbc(String.raw`m \Pc j`);
// outer with optional extra between Bb{t Pu} and tail
const W = (T: string, F: string, X = '') => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${X}${TAILB},`;

// F7 : s7 -> s8
const T0 = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,m_1 \Os,t \Od n`;
const T1 = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,t \Od n,m_1 \Os`;
const F0 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${BBM},m \Os,m_1 \Os`;
const F1 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${bbc(String.raw`j \Pc m`)},m \Os,m_1 \Os`;
const F2 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${bbc(String.raw`m_1 \Pc m`)},m \Os,m_1 \Os`;
const F3 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${bbc(String.raw`m \Pc m_1`)},m \Os,m_1 \Os`;
const F4 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${bbc(String.raw`m \Pc m_1`)},m \Os`;
const T = T0;
runPath('f7', [W(T0, F0), W(T0, F3), W(T1, F3), W(T1.replace(/,m_1 \\Os$/, ''), F4, String.raw`m_1 \Os,`)]);
