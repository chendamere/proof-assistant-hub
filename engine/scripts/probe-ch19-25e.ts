/**
 * Thm25 Oc pull using Pe-conditioned Oc distribution (reverse).
 */
import { just, stepsFor } from './ch19-lab';

const r = String.raw;
const s = stepsFor(25, 'flat');
const L = s[3]!;
const R = s[4]!;

// First move Os into nested Bb (one arm at a time), THEN pull Oc via distribution reverse.
// Or: pull Oc first while Os still outside nested, then move Os in.

// Pull m Oc only (both arms have m Oc m0) via Pe-Oc distribution reverse
// Pattern: Bb{i0 Pe j0}{..., m Oc m0, ...}{..., m Oc m0, ...} → m Oc m0, Bb{...}{... without m Oc}{...}
const pullM = r`,m \Oc m_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
const pullMN = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;

console.log('L→pullM', just(25, L, pullM));
console.log('pullM→pullMN', just(25, pullM, pullMN));
console.log('pullMN→R', just(25, pullMN, R));

// From pullMN to R: need move i0 Os,j0 Os into nested Bb arms
const osInT = r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`;
console.log('pullMN→osInT', just(25, pullMN, osInT));
console.log('osInT→R', just(25, osInT, R));

// Check the Pe-Oc theorem applies in isolation
const tL = r`,m \Oc m_0,\Bb{i_0 \Pe j_0}{,m \Oc m_0,\Tc c_1,}{,m \Oc m_0,\Tc c_2,},`;
const tR = r`,m \Oc m_0,\Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_2,},`;
// wait that's wrong - distribution is:
// ,i Oc m, Bb{i Pe j}{c1}{c2}, ↔ Bb{i Pe j}{i Oc m, c1}{i Oc m, c2},
const dL = r`,m \Oc m_0,\Bb{i_0 \Pe j_0}{,\Tc a,}{,\Tc b,},`;
const dR = r`,\Bb{i_0 \Pe j_0}{,m \Oc m_0,\Tc a,}{,m \Oc m_0,\Tc b,},`;
console.log('\ndist forward', just(25, dL, dR));
console.log('dist reverse', just(25, dR, dL));

// Our Bb condition is i0 Pe j0, but Oc subject is m not i0 - theorem requires Oc subject = Pe left operand!
// Theorem: i Oc m with Bb{i Pe j} — same i!
// We have m Oc m0 inside Bb{i0 Pe j0} — subject m ≠ i0. So theorem doesn't apply!
console.log('\nNOTE: Pe-Oc dist requires Oc subject = Pe left var; our m Oc is different subject');
