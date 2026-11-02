import { chain } from './probe-ch16-135-lib';

const T = ',\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';
const BBj = ',\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},';

// s12: move Bb to end past Os pair; regroup Ob m with m Os
chain('s12full', [
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBj}m_1 \\Os,m \\Os${T}`,
  // Ob m past Pc (already tried) — first pull m1 Os left past Bb
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{j \\Pc t}{,\\Ot n,m_1 \\Os,}{,i \\Od n,m_1 \\Os,},m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{j \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,},m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,m_1 \\Os${BBj}m \\Os${T}`,
  // Ob m past m1 Os
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os${BBj}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBj}m \\Os${T}`,
  // now move Ob m, m Os past Bb (same Os-past-Bb trick on the remaining Os? or whole sandwich)
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{j \\Pc t}{,m \\Os,\\Ot n,}{,m \\Os,i \\Od n,}${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{j \\Pc t}{,\\Ot n,m \\Os,}{,i \\Od n,m \\Os,}${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os${BBj}${T}`,
]);
