import { just, stepsFor } from './ch19-lab';

const r = String.raw;
const steps = stepsFor(25, 'flat');

// After one-arm unfolds, at R1 (= steps[2])
const R1 = steps[2]!;
const R2 = steps[3]!;

// A: move Os into nested Bb arms first (Oc still in outer arm)
const osIn = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

// B: pull Oc out but leave Os outside nested (as in L)
const pullKeepOs = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;

// C: from osIn, pull Oc out → should be R2
const fromOsIn = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('R1→osIn', just(25, R1, osIn));
console.log('osIn→R2', just(25, osIn, R2));
console.log('osIn→fromOsIn', just(25, osIn, fromOsIn));
console.log('fromOsIn≈R2?', just(25, fromOsIn, R2));
console.log('R1→pullKeepOs', just(25, R1, pullKeepOs));
console.log('pullKeepOs→R2', just(25, pullKeepOs, R2));

// one arm Os move
const osInT = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('R1→osInT', just(25, R1, osInT));
console.log('osInT→osIn', just(25, osInT, osIn));

// step3: pull Rc(m0;n0) out of arms
const L3 = R2;
const R3 = steps[4]!;
console.log('\nstep3 L→R', just(25, L3, R3));
const rcOutT = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L3→rcOutT', just(25, L3, rcOutT));
console.log('rcOutT→R3', just(25, rcOutT, R3));

// step5: push Oc into arms (inverse of pull)
const L5 = steps[5]!;
const R5 = steps[6]!;
console.log('\nstep5 L→R', just(25, L5, R5));
const pushT = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_3,},}{,\Bb{i_0 \Pe j_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L5→pushT', just(25, L5, pushT));
console.log('pushT→R5', just(25, pushT, R5));

// step6 fold
console.log('step6', just(25, R5, steps[7]!));
