import { just } from './ch19-lab';

const r = String.raw;
const reexp = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const R = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

// true arm only
const t1 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('reexp→t1', just(25, reexp, t1));
console.log('t1→R', just(25, t1, R));

// Via unfold nested Pe, reorder Os next to nested Os, refold
const unfT = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),m_0 \Pe n_0,m_0 \Os,n_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
// That's wrong - nested Bb has two arms. Need to flatten carefully.

// Try Os distribution into nested Bb{m0 Pe}: 
// ,i0 Os, Bb{m0 Pe}{c1}{c2}, ↔ Bb{m0 Pe}{i0 Os, c1}{i0 Os, c2},
const osDistL = r`,i_0 \Os,\Bb{m_0 \Pe n_0}{,\Tc c_1,}{,\Tc c_2,},`;
const osDistR = r`,\Bb{m_0 \Pe n_0}{,i_0 \Os,\Tc c_1,}{,i_0 \Os,\Tc c_2,},`;
console.log('Os dist into Pe Bb', just(25, osDistL, osDistR));

// In context: true arm content only as expression... 
const armL = r`,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const armR = r`,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},`;
console.log('arm Os into nested', just(25, armL, armR));

// stepwise arm: first i0 Os into nested
const arm1 = r`,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`;
console.log('armL→arm1', just(25, armL, arm1));
console.log('arm1→armR', just(25, arm1, armR));

// Rc then Os then Bb - reorder Os next to Bb first
const armOrd = r`,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
console.log('armL→armOrd', just(25, armL, armOrd));
console.log('armOrd→armR', just(25, armOrd, armR));
