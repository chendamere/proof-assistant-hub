import { j, jAll, chain } from './probe-ch16-135-lib';

const BBt = ',\\Bb{i \\Pu}{,i \\Od n,}{,i \\Ob m,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,},\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},';
const s0 = ',i \\Pb j,\\Bb{i \\Pb t}{,\\Tc c_1,}{,\\Tc c_2,},';
const s1ps = ',i \\Ps j,' + BBt;
const s1pb = ',i \\Pb j,' + BBt;
const s2 =
  ',i \\nPu,i \\Ob m_1,m_1 \\Pc j,m_1 \\Os,' + BBt;

console.log('s0->s1(Ps)', jAll(s0, s1ps));
console.log('s0->s1(Pb)', jAll(s0, s1pb));
console.log('s1(Ps)->s2', jAll(s1ps, s2));
console.log('s1(Pb)->s2', jAll(s1pb, s2));
