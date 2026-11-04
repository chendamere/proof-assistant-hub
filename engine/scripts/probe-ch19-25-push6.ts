import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const L = stepsFor(25, 'flat')[36]!;
const R = stepsFor(25, 'flat')[37]!;

const tTrue = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,\Bb{i_0 \Pe j_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const tBoth = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const adj3 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,i \Oc i_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const adj = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,Rc(i_0; j_0),i \Oc i_0,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pI = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const adj2 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),Rc(i_0; j_0),j \Oc j_0,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pIJ = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pAll = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('adj3→adj', just(25, adj3, adj));
checkPath(25, [L, tTrue, tBoth, adj3, adj, pI, adj2, pIJ, pAll, R]);
