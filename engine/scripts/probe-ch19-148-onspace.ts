import { just, hypFor, ensure, fingerprint } from './ch19-lab';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const hyp = hypFor(148);
const a = ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),';
const b = ',\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),';
console.log('norm a', normalizeSpacing(a));
console.log('norm b', normalizeSpacing(b));
console.log('ensure a', ensure(a));
console.log('ensure b', ensure(b));
console.log('fp eq', fingerprint(a) === fingerprint(b));
console.log('just', just(148, a, b, hyp));
