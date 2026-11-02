import { j, jAll, chain, ensure } from './probe-ch16-135-lib';

const nPuTail = ',\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';

// s6: rearrange Ob sandwiches
chain('s6', [
  ',i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\nPu,i \\Ob m,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,' + nPuTail,
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,' + nPuTail,
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,m_1 \\Os,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,' + nPuTail,
  ',i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m_1 \\Os,m \\Os,' + nPuTail,
]);

// s12: bubble Os pairs right of Ob m sandwich past Bb
chain('s12', [
  ',i \\nPu,i \\Ob m_1,i \\Ob m,m_1 \\Pc j,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},m_1 \\Os,m \\Os,' + nPuTail,
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,i \\Ob m,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},m_1 \\Os,m \\Os,' + nPuTail,
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,' + nPuTail,
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},' + nPuTail,
]);

// s13: fold Pb
console.log('s13', jAll(
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,i \\Ob m,m \\Os,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},' + nPuTail,
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},' + nPuTail
));

// s14: introduce n Pu / n nPu into arms
console.log('s14', jAll(
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},' + nPuTail,
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,n \\nPu,},' + nPuTail
));
chain('s14m', [
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,}{,i \\Od n,},' + nPuTail,
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,},' + nPuTail,
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,}{,i \\Od n,n \\nPu,},' + nPuTail,
]);

// s16: case-focus / merge nested Bb{n Pu}
console.log('s16', jAll(
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},}{,i \\Od n,n \\nPu,\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},},',
  ',i \\Pb j,\\Bb{j \\Pc t}{,\\Ot n,n \\Pu,n \\Os,\\Tc c_1,}{,i \\Od n,n \\nPu,n \\Os,\\Tc c_2,},'
));
