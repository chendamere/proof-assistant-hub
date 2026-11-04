import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const L = stepsFor(25, 'flat')[36]!;
const R = stepsFor(25, 'flat')[37]!;

// Move m0 Os out of inner Bb to m0 Pe arm top — true arm first
const t1 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,\Bb{i_0 \Pe j_0}{,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,},}{,\Bb{i_0 \Pe j_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const t2 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,\Bb{i_0 \Pe j_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const t3 = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('L→t1', just(25, L, t1));
console.log('L→t2', just(25, L, t2));
console.log('t2→t3', just(25, t2, t3));

// From inner: pull m0 Os via release-branch reverse (Os out of Bb)
const bare = r`,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_3,},`;
const inner = r`,\Bb{i_0 \Pe j_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,},`;
console.log('inner→bare Os out', just(25, inner, bare));
console.log('bare→inner', just(25, bare, inner));

// one Os out
const one = r`,m_0 \Os,\Bb{i_0 \Pe j_0}{,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,},`;
console.log('inner→one', just(25, inner, one));
console.log('one→bare2', just(25, one, r`,m_0 \Os,n_0 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},`));

const folded = r`,\Bb{m \Pne n}{,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('t3→folded', just(25, t3, folded));
console.log('folded→R', just(25, folded, R));
