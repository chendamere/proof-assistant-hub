import { runPath } from './probe-ch16-138-lib';

const TAILB = String.raw`\Bb{n \Pu}{,n \Os,\Tc c_1,}{,n \Os,\Tc c_2,}`;
const T6 = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,m_1 \Os,t \Od n`;
const BBM = String.raw`\Bb{m \Pc j}{,\Ot n,}{,t \Od n,}`;
const W = (F: string, T = T6) => String.raw`,\Bb{t \Pu}{,${T},}{,${F},},${TAILB},`;

// F6 : s6 -> s7 (false arm)
const F0 = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,m_1 \Os,t \Ob m,${BBM},m \Os`;
const F1 = String.raw`i \nPu,i \Ob m_1,m_1 \Pc j,t \Ob m,m_1 \Os,${BBM},m \Os`;
const F2 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,m_1 \Os,${BBM},m \Os`;
const F3 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,m_1 \Os,${BBM},m \Os`;
const FG = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${BBM},m \Os,m_1 \Os`;
// m_1 Os into Bb arms
const F4 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,\Bb{m \Pc j}{,m_1 \Os,\Ot n,}{,m_1 \Os,t \Od n,},m \Os`;
const F5 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,\Bb{m \Pc j}{,\Ot n,m_1 \Os,}{,t \Od n,m_1 \Os,},m \Os`;
const F6 = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,${BBM},m_1 \Os,m \Os`;

const F4a = String.raw`i \nPu,i \Ob m_1,t \Ob m,m_1 \Pc j,\Bb{m \Pc j}{,\Ot n,m_1 \Os,}{,m_1 \Os,t \Od n,},m \Os`;
runPath('f6', [W(F0), W(F1), W(F2), W(F4), W(F4a), W(F5), W(F6), W(FG)]);

