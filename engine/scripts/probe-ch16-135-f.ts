import { j, chain } from './probe-ch16-135-lib';

const T = ',\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';
const BBm = ',\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},';
const BBj = ',\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},';

const start = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os${BBm}m \\Os${T}`;
const pushed = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,},m \\Os${T}`;
const reordT = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,m_1 \\Os,i \\Od n,},m \\Os${T}`;
const reord = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,i \\Od n,m_1 \\Os,},m \\Os${T}`;
const pulled = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm}m_1 \\Os,m \\Os${T}`;

chain('Os past Bb', [start, pushed, reordT, reord, pulled]);

// Full s6 from book L
chain('s6full', [
  `,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\nPu,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\Ob m_1,m_1 \\Pc j,i \\nPu,m_1 \\Os,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\Ob m_1,i \\nPu,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os${BBm}m \\Os${T}`,
  pushed,
  reordT,
  reord,
  pulled,
]);

// s12 analogous with BBj
const s12start = `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBj}m_1 \\Os,m \\Os${T}`;
// book s12 L has Os before Bb already at end... L is Ob m1, Ob m, m1 Pc, Bb, m1 Os, m Os
// R is Ob m1, m1 Pc, m1 Os, Ob m, m Os, Bb
// So s12 is DIFFERENT - it's moving the Bb to the end past both Os, and regrouping Ob m with its Os!

chain('s12book', [
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBj}m_1 \\Os,m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m${BBj}m_1 \\Os,m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os${BBj}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBj}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os${BBj}${T}`,
]);
