/** Fast derived-only checks for Os→Bb push (no rule index). */
import { ensure } from './ch19-lab';
import { matchesDerivedBbTransition, matchesCommonArmFactor } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);

function t(label: string, a: string, b: string) {
  const A = p(a);
  const B = p(b);
  console.log(
    label,
    'caf',
    matchesCommonArmFactor(A, B),
    'der',
    matchesDerivedBbTransition(A, B)
  );
}

const bb = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,}`;
const bbI = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
const bbIM = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;
const head = `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0),`;

t('i1 adj push', `${head} i_1 \\Os, ${bb}`, `${head} ${bbI}`);
t('m1 after i1 inside', `${head} m_1 \\Os, ${bbI}`, `${head} ${bbIM}`);
t('both adj push both', `${head} i_1 \\Os, m_1 \\Os, ${bb}`, `${head} ${bbIM}`);
t('order m1 i1 then push i1', `${head} m_1 \\Os, i_1 \\Os, ${bb}`, `${head} m_1 \\Os, ${bbI}`);
t('both after Bb push', `${head} ${bb}, i_1 \\Os, m_1 \\Os`, `${head} ${bbIM}`); // unlikely
t('i1 after Bb', `${head} ${bb}, i_1 \\Os`, `${head} ${bbI}`);
// book false-arm missing leading comma
const bbBook = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, \\Tc c_2,}`;
const bbIBook = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
t('book false-arm comma i1', `${head} i_1 \\Os, ${bbBook}`, `${head} ${bbIBook}`);
