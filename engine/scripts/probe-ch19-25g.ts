import { just } from './ch19-lab';

const r = String.raw;

// No outer create-copy
const a = r`,\Bb{i_0 \Pe j_0}{,m \Oc m_0,\Tc c_1,}{,m \Oc m_0,\Tc c_2,},`;
const b = r`,m \Oc m_0,\Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_2,},`;
console.log('bare pull', just(25, a, b));
console.log('bare push', just(25, b, a));

// With unrelated outer atoms
const c = r`,x \Pu,\Bb{i_0 \Pe j_0}{,m \Oc m_0,\Tc c_1,}{,m \Oc m_0,\Tc c_2,},`;
const d = r`,m \Oc m_0,x \Pu,\Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_2,},`;
console.log('with Pu', just(25, c, d));

// With create-copy outer
const e = r`,i \Oc i_0,\Bb{i_0 \Pe j_0}{,m \Oc m_0,i_0 \Os,}{,m \Oc m_0,i_0 \Os,},`;
const f = r`,m \Oc m_0,i \Oc i_0,\Bb{i_0 \Pe j_0}{,i_0 \Os,}{,i_0 \Os,},`;
console.log('with create-copy', just(25, e, f));

// Oc first then Os in arm - create-copy inside arm?
const g = r`,i \Oc i_0,\Bb{i_0 \Pe j_0}{,m \Oc m_0,i_0 \Os,}{,m \Oc m_0,i_0 \Os,},`;
console.log('g→f', just(25, g, f));

// Maybe need Blb not Bb?
const h = r`,\Blb{i_0 \Pe j_0}{,m \Oc m_0,}{,m \Oc m_0,},`;
const i = r`,m \Oc m_0,\Blb{i_0 \Pe j_0}{,}{,},`;
console.log('Blb pull', just(25, h, i));

// Full: use if() form
const j = r`,\Bb{if(i_0 \Pe j_0)}{,m \Oc m_0,\Tc c_1,}{,m \Oc m_0,\Tc c_2,},`;
const k = r`,m \Oc m_0,\Bb{if(i_0 \Pe j_0)}{,\Tc c_1,}{,\Tc c_2,},`;
console.log('if form pull', just(25, j, k));
