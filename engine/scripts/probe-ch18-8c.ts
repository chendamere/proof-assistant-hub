import { chain, j, makeIndex, ensure } from './probe-ch18-lib';
import * as CF from '../src/inferenceRules/caseFocus';

const index = makeIndex(8);
const L =
  ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,i \\On,j \\On,\\In \\Pn i,Rc(i;j),},';
const R =
  ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,i \\On,j \\On,\\In \\Pn i,Rc(i;j),\\Bb{i \\Pu}{,}{,j \\Pu,},},';
const out =
  ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,}{,i \\On,j \\On,\\In \\Pn i,Rc(i;j),},\\Bb{i \\Pu}{,}{,j \\Pu,},';

function who(a: string, b: string) {
  const names: string[] = [];
  for (const [n, fn] of Object.entries(CF)) {
    if (!n.startsWith('matches') || n === 'matchesDerivedBbTransition') continue;
    try {
      if ((fn as (l: string, r: string) => boolean)(ensure(a), ensure(b))) names.push(n);
    } catch {
      /* */
    }
  }
  return names;
}

console.log('L->R', j(index, L, R), who(L, R));
console.log('L->out', j(index, L, out), who(L, out));
console.log('out->R', j(index, out, R), who(out, R));
chain(index, 'via-out', [L, out, R]);

// try: duplicate Bb onto false via sandwich of pull+push
console.log('out->L', j(index, out, L), who(out, L));
