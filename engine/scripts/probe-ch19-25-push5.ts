import { just, checkPath } from './ch19-lab';

const r = String.raw;
const tBoth = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const adj = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,Rc(i_0; j_0),i \Oc i_0,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pI = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const adj2 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),Rc(i_0; j_0),j \Oc j_0,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pIJ = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const adj3 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,i \Oc i_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('tBoth→adj', just(25, tBoth, adj));
console.log('adj→pI', just(25, adj, pI));
console.log('tBoth→adj3', just(25, tBoth, adj3));
console.log('pI→adj2', just(25, pI, adj2));
console.log('adj2→pIJ', just(25, adj2, pIJ));

// Try fold m with i Oc still outside but adjacent? No that won't put i inside.

// Bare distribute test
console.log(
  'bare Oc into Pe',
  just(
    25,
    r`,i \Oc i_0,\Bb{m_0 \Pe n_0}{,m_0 \Os,\Tc c_1,}{,m_0 \Os,\Tc c_2,},`,
    r`,\Bb{m_0 \Pe n_0}{,m_0 \Os,i \Oc i_0,\Tc c_1,}{,m_0 \Os,i \Oc i_0,\Tc c_2,},`
  )
);
