import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(25, 'flat');
console.log('n', s.length, 'fail@', checkPath(25, s, null, false));
const L = s[16]!;
const R = s[17]!;
console.log('L', L.slice(0, 100));
console.log('R', R.slice(0, 100));

// fold outer Pne
const folded = r`,m \Oc m_0,n \Oc n_0,\Bb{i \Pne j}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
// wait - folding discharges i Oc and Os - but Os are inside nested now, so fold may not work!

console.log('L→folded', just(25, L, folded));

// direct Rc pull with create-copy outer present
console.log('L→R', just(25, L, R));

// one arm
const rcT = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L→rcT', just(25, L, rcT));
console.log('rcT→R', just(25, rcT, R));

// Try fold by first moving Os back out of nested (undo), then fold, pull Rc, reexpand, move Os back in
const osOut = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('L→osOut', just(25, L, osOut));

const folded2 = r`,m \Oc m_0,n \Oc n_0,\Bb{i \Pne j}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('osOut→folded2', just(25, osOut, folded2));
const pullRc = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{i \Pne j}{,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('folded2→pullRc', just(25, folded2, pullRc));
const reexp = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('pullRc→reexp', just(25, pullRc, reexp));
console.log('reexp→R', just(25, reexp, R));
