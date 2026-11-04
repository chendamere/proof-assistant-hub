import { just, ensure, checkPath, fingerprint } from './ch25-lab';

console.log('57', just(12, ',t \\nPu,t \\nPu,', ',t \\nPu,') ?? 'FAIL');
console.log('56', just(12, ',t \\Pu,t \\Pu,', ',t \\Pu,') ?? 'FAIL');
console.log(
  'via Pe merge',
  just(12, ',t \\nPu,t \\Pe t_0,t \\nPu,', ',t \\nPu,t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'adjacent undup',
  just(12, ',t \\nPu,t \\nPu,t \\Pe t_0,', ',t \\nPu,t \\Pe t_0,') ?? 'FAIL'
);
console.log(
  'reorder then undup',
  just(12, ',t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,', ',t \\nPu,t \\nPu,t \\Pe t_0,t \\Oa j_2,') ?? 'FAIL'
);

const finish = [
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  // bring nPus together
  ',t \\nPu,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  ',t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',t \\Pe t_0,Ins(t;j_2),t \\Oa j_1,',
  ',t \\Pe t_0,Ins(t;j_2),t \\nPu,t \\Oa j_1,',
  ',t \\Pe t_0,Ins(t;j_2),Ins(t;j_1),',
].map(ensure);
console.log('\nfinish2');
const f = checkPath(12, finish);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(finish[f]!));
  console.log('R', fingerprint(finish[f + 1]!));
}
