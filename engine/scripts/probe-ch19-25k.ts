import { just } from './ch19-lab';

const r = String.raw;

// Build arm path: start armL
const armL = r`,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const armR = r`,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},`;

// reorder to put i0 Os next to Bb
const m1 = r`,j_0 \Os,Rc(m_0;n_0),i_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`;
const m2 = r`,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`;
const m3 = r`,Rc(m_0;n_0),j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`;
const m4 = r`,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},`;

console.log('armL→m1', just(25, armL, m1));
console.log('m1→m2', just(25, m1, m2));
console.log('m2→m3', just(25, m2, m3));
console.log('m3→m4', just(25, m3, m4));
console.log('m4≈armR', just(25, m4, armR));

// simpler adjacent: just i0 Os, Bb
console.log('simple', just(25, r`,i_0 \Os,\Bb{m_0 \Pe n_0}{,\Tc c_1,}{,\Tc c_2,},`, r`,\Bb{m_0 \Pe n_0}{,i_0 \Os,\Tc c_1,}{,i_0 \Os,\Tc c_2,},`));

// with Rc before: Rc, i0 Os, Bb
console.log(
  'Rc Os Bb',
  just(
    25,
    r`,Rc(m_0;n_0),i_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`,
    r`,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},`
  )
);

// Both Os at once next to Bb
console.log(
  'both Os',
  just(
    25,
    r`,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},`,
    r`,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},`
  )
);
