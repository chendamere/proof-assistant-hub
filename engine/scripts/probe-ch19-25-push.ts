import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(25, 'flat');
const L = s[36]!;
const R = s[37]!;
console.log('just L→R', just(25, L, R));

// fold nested i Pne inside both arms
const foldI = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i \Pne j}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i \Pne j}{,\Tc c_2,}{,\Tc c_4,},},`;
// wait - folding would discharge i Oc from outside into Pne - L has i Oc OUTSIDE. So fold of nested content only if Oc/Os for i are inside.

// Move Os out of nested first (m0 Os already at nested with i0 Os)
const osOutT = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,\Bb{i_0 \Pe j_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L→osOutT', just(25, L, osOutT));

// Try: push i Oc into arms via create-copy with fold of m?
const folded = r`,\Bb{m \Pne n}{,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L→folded m', just(25, L, folded));

// From L, Os for m0 are inside nested - fold needs them at arm top. So reverse Os into nested for m0/n0 only.
const mOsOut = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L→mOsOut', just(25, L, mOsOut));
console.log('mOsOut→folded', just(25, mOsOut, folded));
console.log('folded→R?', just(25, folded, R));

// After fold, re-expand with i Oc already inside = R structure
const reexpR = R;
console.log('folded→reexpR', just(25, folded, reexpR));
