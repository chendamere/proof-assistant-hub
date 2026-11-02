import { j, chain } from './probe-ch16-135-lib';

const T = ',\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';
const BBm = ',\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},';
const BBj = ',\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},';

// s6
chain('s6', [
  `,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\nPu,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\Ob m_1,m_1 \\Pc j,i \\nPu,m_1 \\Os,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\Ob m_1,i \\nPu,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os${BBm}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBm}m_1 \\Os,m \\Os${T}`,
]);

// s12 — start after j Pc already substituted
chain('s12', [
  `,i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j${BBj}m_1 \\Os,m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m${BBj}m_1 \\Os,m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m${BBj}m \\Os${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os${BBj}${T}`,
]);

// s13 fold: drop empty create-subnode then subnode-5
chain('s13', [
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os${BBj}${T}`,
  `,i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os${BBj}${T}`,
  `,i \\Pb j${BBj}${T}`,
]);

// s14
chain('s14', [
  `,i \\Pb j${BBj}${T}`,
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,}${T}`,
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,n \\nPu,}${T}`,
]);

// s16 case focus
chain('s16', [
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`,
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},`,
]);
console.log('s16 direct', j(
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},`,
  `,i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},`
));
