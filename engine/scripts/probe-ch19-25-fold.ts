import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const L = stepsFor(25, 'flat')[44]!;
const R = stepsFor(25, 'flat')[45]!;

console.log('L→R', just(25, L, R));

// fold inner i Pne both arms
const innerFold = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i \Pne j}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{i \Pne j}{,\Tc c_2,}{,\Tc c_4,},},`;
const innerT = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Bb{i \Pne j}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('L→innerT', just(25, L, innerT));
console.log('innerT→innerFold', just(25, innerT, innerFold));
console.log('L→innerFold', just(25, L, innerFold));
console.log('innerFold→R', just(25, innerFold, R));

checkPath(25, [L, innerT, innerFold, R]);
