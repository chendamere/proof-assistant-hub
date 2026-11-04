import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
console.log('n', s.length);
const fails: number[] = [];
for (let i = 0; i < s.length - 1; i++) {
  const j = just(148, s[i]!, s[i + 1]!, hyp);
  if (!j) fails.push(i);
  else if (i >= 26 && i <= 38) console.log(`${i}->${i + 1} ${j}`);
}
console.log('fails', fails.join(','));
for (const i of fails.slice(0, 10)) {
  console.log(`\nFAIL ${i}`);
  console.log('A', ensure(s[i]!));
  console.log('B', ensure(s[i + 1]!));
}

// probe 27 unfactor path
console.log('\n=== 27 path ===');
const A = s[27]!;
const B = s[28]!;
const mAdd =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const u2 =
  ',\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
console.log('A→mAdd', just(148, A, mAdd, hyp));
console.log('mAdd→u2', just(148, mAdd, u2, hyp));
console.log('u2→B', just(148, u2, B, hyp));
console.log('A→u2', just(148, A, u2, hyp));
console.log('A→B', just(148, A, B, hyp));
