import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const armL = r`,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const a1 = r`,j_0 \Os,i_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const m1 = r`,j_0 \Os,Rc(m_0;n_0),i_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const m2 = r`,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`;
const m3 = r`,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`;
const m4 = r`,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},`;

console.log('armL→a1', just(25, armL, a1));
console.log('a1→m1', just(25, a1, m1));
console.log('armL→m1 via Rc first?', just(25, armL, r`,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`));

const alt1 = r`,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const alt2 = r`,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const alt3 = r`,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
console.log('armL→alt1', just(25, armL, alt1));
console.log('alt1→alt2', just(25, alt1, alt2));
console.log('alt2→m1-like', just(25, alt2, m1));
console.log('alt2→dist i0', just(25, alt2, r`,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`));

// Full chapter path for reexp→R using arm transforms inside both Bb arms
const reexp = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const R = stepsFor(25, 'flat')[4]!;

// Apply alt1 pattern in true arm only
const r1 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const r2 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const r3 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const r4 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;

console.log('\nin context:');
console.log('reexp→r1', just(25, reexp, r1));
console.log('r1→r2', just(25, r1, r2));
console.log('r2→r3', just(25, r2, r3));
console.log('r3→r4', just(25, r3, r4));
