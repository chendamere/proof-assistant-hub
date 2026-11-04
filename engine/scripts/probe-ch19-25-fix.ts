import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(25, 'flat');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(25, s[i]!, s[i + 1]!);
  if (!j) fails.push(i);
}
console.log('fails', fails.join(',') || 'none');

const L1 = s[1]!;
const R1 = s[2]!;
const trueOnly = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{if(m \Pne n)}{,\Tc c_3,}{,\Tc c_4,},},`;
console.log('\nFAIL1:');
console.log('L→trueOnly', just(25, L1, trueOnly));
console.log('trueOnly→R', just(25, trueOnly, R1));

const L2 = s[2]!;
const R2 = s[3]!;
console.log('\nFAIL2 L→R', just(25, L2, R2));
console.log('L2', ensure(L2));
console.log('R2', ensure(R2));

// fold outer create-copy first
const foldOuter = r`,\Bb{if(i \Pne j)}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const pullM = r`,m \Oc m_0,\Bb{if(i \Pne j)}{,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const pullMN = r`,m \Oc m_0,n \Oc n_0,\Bb{if(i \Pne j)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
// R2 has Oc outside + Os inside nested + Rc still in arms - match current step 3
const toR2via = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;

console.log('L2→foldOuter', just(25, L2, foldOuter));
console.log('foldOuter→pullM', just(25, foldOuter, pullM));
console.log('pullM→pullMN', just(25, pullM, pullMN));
console.log('pullMN→toR2', just(25, pullMN, toR2via));
console.log('toR2==R2?', ensure(toR2via) === ensure(R2));

// Os move into nested before fold?
const osInNest = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L2→osInNest', just(25, L2, osInNest));
console.log('osInNest→R2', just(25, osInNest, R2));

// one Os at a time true arm
const os1 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('L2→os1', just(25, L2, os1));

const Lf = s[s.length - 2]!;
const Rf = s[s.length - 1]!;
console.log('\nFAIL31 L→R', just(25, Lf, Rf));
const innerT = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Bb{if(i \Pne j)}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
const innerFold = r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Bb{if(i \Pne j)}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{if(i \Pne j)}{,\Tc c_2,}{,\Tc c_4,},},`;
console.log('L→innerT', just(25, Lf, innerT));
console.log('innerT→innerFold', just(25, innerT, innerFold));
console.log('innerFold→R', just(25, innerFold, Rf));
checkPath(25, [Lf, innerT, innerFold, Rf]);
