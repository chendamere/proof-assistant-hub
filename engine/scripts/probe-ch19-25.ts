/**
 * Probe thm25 nested Bb swap fails — try one-arm unfolds and pull-outs.
 */
import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const steps = stepsFor(25, 'flat');
console.log('n', steps.length);
checkPath(25, steps);

// step1: unfold inner Pne in both arms at once — try one arm
const L1 = steps[1]!;
const R1 = steps[2]!;
const trueOnly = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{m \Pne n}{,\Tc c_3,}{,\Tc c_4,},},`;
const falseOnly = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Bb{m \Pne n}{,\Tc c_1,}{,\Tc c_2,},}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;

console.log('\nstep1 one-arm:');
console.log('L→trueOnly', just(25, L1, trueOnly));
console.log('trueOnly→R', just(25, trueOnly, R1));
console.log('L→falseOnly', just(25, L1, falseOnly));
console.log('falseOnly→R', just(25, falseOnly, R1));
console.log('L→R', just(25, L1, R1));

// step2: pull m Oc n Oc out — try stepwise
const L2 = R1;
const R2 = steps[3]!;
console.log('\nstep2 L→R', just(25, L2, R2));

// Intermediate: both Oc outside but still inside? or pull one binding
const pullM = r`,m \Oc m_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const pullMN = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
// R2 also moves Os inside nested Bb - more than just pull
console.log('L2→pullMN', just(25, L2, pullMN));
console.log('pullMN→R2', just(25, pullMN, R2));

// Maybe: first reorder Os next to nested content before pull
const reorderOs = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_4,},},`;
console.log('L2→reorderOs', just(25, L2, reorderOs));
console.log('reorderOs→R2', just(25, reorderOs, R2));
