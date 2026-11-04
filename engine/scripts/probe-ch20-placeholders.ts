import { just, ensure, fingerprint } from './ch20-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const check = (lab: string, a: string, b: string, thm = 172) => {
  const der = matchesDerivedBbTransition(a, b);
  const j = der ? 'der' : just(thm, a, b);
  console.log(lab, j ?? 'FAIL');
};

// 969 → 971 case focus false arm
const s969 = p(
  `,\\Bb{}{,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\Pu, i \\Pnm j,}{,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\nPu,},`
);
const s971 = p(`,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\nPu,`);
check('969→971 focus F', s969, s971);

// 982 → 984 distribute into Bb
const s982 = p(`,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\nPu, i \\Pnm j,`);
const s984 = p(
  `,\\Bb{}{,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\Pu, i \\Pnm j,}{,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\nPu, i \\Pnm j,},`
);
check('982→984 merge Bb', s982, s984);

// via empty Bb first?
const mid = p(`,i \\nPu, \\In \\Ps i, i \\Pne j, j \\nPu, j \\On, j \\nPu, i \\Pnm j, \\Bb{}{,}{,},`);
check('982→mid empty Bb', s982, mid);
check('mid→984', mid, s984);
