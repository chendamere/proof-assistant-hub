import { just } from './ch19-lab';

const r = String.raw;

// Minimal: Oc at start of both arms, Pe cond, pull out
const a = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,i_0 \Os,j_0 \Os,}{,m \Oc m_0,i_0 \Os,j_0 \Os,},`;
const b = r`,m \Oc m_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`;
console.log('minimal pull', just(25, a, b));

// Oc after Os in arms (as in book)
const c = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,m \Oc m_0,}{,i_0 \Os,j_0 \Os,m \Oc m_0,},`;
console.log('Oc after Os', just(25, c, b));

// reorder then pull
const d = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,m \Oc m_0,},`;
console.log('c→d one arm reorder', just(25, c, d));
console.log('d→a both reordered', just(25, d, a));
console.log('c→a both', just(25, c, a));

// With nested Bb present
const e = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const f = r`,m \Oc m_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('nested Oc first pullM', just(25, e, f));

// From book L: Os before Oc — reorder Os past Oc in arms first
const L = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const L2 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,i_0 \Os,j_0 \Os,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const L3 = e; // Oc first both arms
console.log('L→L2', just(25, L, L2));
console.log('L2→L3', just(25, L2, L3));
console.log('L→L3', just(25, L, L3));
