import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const L = stepsFor(25, 'flat')[36]!;
const R = stepsFor(25, 'flat')[37]!;

const t2 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

// push i Oc into arms
const pI = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pIJ = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const pAll = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('L→t2', just(25, L, t2));
console.log('t2→pI', just(25, t2, pI));
console.log('pI→pIJ', just(25, pI, pIJ));
console.log('pIJ→pAll', just(25, pIJ, pAll));
console.log('t2→pAll', just(25, t2, pAll));
console.log('pAll→R', just(25, pAll, R));

const folded = r`,\Bb{m \Pne n}{,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('pAll→folded', just(25, pAll, folded));
console.log('folded→R', just(25, folded, R));

checkPath(25, [L, t2, pI, pIJ, pAll, folded, R]);
