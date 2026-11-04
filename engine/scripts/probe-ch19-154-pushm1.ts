import { ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesCommonArmFactor, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const head = `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1),`;
const bbI = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
const bbIM = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;
const bbIMc = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;

const A = p(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), m_1 \\Os, ${bbI}`);
const Bbook = p(stepsFor(154, 'flat')[3]!);
const Bsyn = p(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbIM}`);
const BsynC = p(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbIMc}`);

console.log('fp A', fingerprint(A));
console.log('fp Bbook', fingerprint(Bbook));
console.log('fp Bsyn', fingerprint(Bsyn));
console.log('fp equal book/syn', fingerprint(Bbook) === fingerprint(Bsyn));
console.log('caf A→Bsyn', matchesCommonArmFactor(A, Bsyn));
console.log('caf A→BsynC', matchesCommonArmFactor(A, BsynC));
console.log('caf A→Bbook', matchesCommonArmFactor(A, Bbook));
console.log('der A→Bbook', matchesDerivedBbTransition(A, Bbook));

// Match der.ts successful case exactly
const head2 = `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0),`;
const bbI2 = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
const bbIM2 = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;
console.log('der.ts style', matchesCommonArmFactor(p(`${head2} m_1 \\Os, ${bbI2}`), p(`${head2} ${bbIM2}`)));
