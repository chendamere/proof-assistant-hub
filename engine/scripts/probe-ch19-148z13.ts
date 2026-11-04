import { just, hypFor, ensure, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const p = (s: string) => ensure(s);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}${matchesDerivedBbTransition(ensure(a), ensure(b)) ? ' [der]' : ''}`);
  return !!j;
};

const B = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
);
const e53b = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,},`
);

// drop outside j1 (dup with false)
const e53 = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,},`
);
step('e53b→e53 drop outside j1', e53b, e53);

// push via derived from e53
step('e53→B', e53, B);
console.log('der', matchesDerivedBbTransition(e53, B));

// partial push: only i1
const p1 = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,},`
);
step('e53b→p1', e53b, p1);
step('e53→p1', e53, p1);

// from e53: 20 push i1 into arms
const p1b = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,},`
);
step('e53→p1b', e53, p1b);
step('p1b→B', p1b, B);

// factor reverse from e53: treat outside as to-be-pushed
const both = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
);
step('e53→both/B', e53, both);

// Move Bb before the payload then unfactor
const frontBb = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
step('e53→frontBb', e53, frontBb);
step('frontBb→B', frontBb, B);
console.log('der front→B', matchesDerivedBbTransition(frontBb, B));

// 112 bubble check only
console.log('\n=== 112 ===');
const f2 = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const C = p(
  `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const b1 = p(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const b2 = p(
  `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
step('f2→b1', f2, b1);
step('b1→b2', b1, b2);
step('b2→C', b2, C);
console.log('path', checkPath(148, [f2, b1, b2, C], hyp, true) < 0 ? 'OK' : 'broke');
