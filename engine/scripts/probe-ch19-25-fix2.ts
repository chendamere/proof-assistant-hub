import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(25, 'flat');
const L2 = s[2]!;
const R2 = s[3]!;

const folded = r`,\Bb{if(i \Pne j)}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const pullMN = r`,m \Oc m_0,n \Oc n_0,\Bb{if(i \Pne j)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const reexp = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const t1 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const t2 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const t2b = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const t3 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const t4 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const f1 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const f2 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const f2b = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const f3 = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_4,},},`;

const path = [L2, folded, pullMN, reexp, t1, t2, t2b, t3, t4, f1, f2, f2b, f3, R2];
console.log('R2 match f3→R2', just(25, f3, R2));
console.log('ensure R2==f3+?', ensure(R2) === ensure(r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`));
console.log('fail@', checkPath(25, path));
