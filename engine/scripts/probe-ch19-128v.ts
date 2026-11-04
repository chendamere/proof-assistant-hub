import { just, ensure, indexFor } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { theorems } from '../../src/data/theorems';

const rule = theorems.find((t) => t.id === 'theorems-of-identical-node-comparison-76-isjbifj')!;
const idx = indexFor(128);
function t(name: string, a: string, b: string) {
  const rr = checkInferenceRules(ensure(a), ensure(b), rule.rightSide, rule.leftSide, {
    dagCache: idx.dagCache,
  });
  console.log(name, 'match', rr.match, 'just', just(128, a, b));
}

const nest = '{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}';

t(
  'outer+empty',
  `,\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1,\\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},`,
  `,\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1,\\Bb{if(j_1 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},`
);
t(
  'outer+Os',
  `,\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1,\\Bb{if(j_0 \\Pe i_0)}${nest},}{,\\Tc c_2,},`,
  `,\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1,\\Bb{if(j_1 \\Pe i_0)}${nest},}{,\\Tc c_2,},`
);
t(
  'outer+Os+iPs+fa',
  `,\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}${nest},}{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, },`,
  `,\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb{if(j_1 \\Pe i_0)}${nest},}{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, },`
);

// Strategy: temporarily clear nested arms to Tc-only, apply 76, restore Os
const clear = '{,\\Tc c_1,}{,\\Tc c_3,}';
const withOs = nest;
const base = `,\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}`;
const baseR = `,\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Ps i_1, j_0 \\Ps j_1, \\Bb{if(j_1 \\Pe i_0)}`;
const fa = `{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, },`;

const p0 = `${base}${withOs},}${fa}`;
const p1 = `${base}${clear},}${fa}`; // strip Os from nested arms
const p2 = `${baseR}${clear},}${fa}`; // apply 76
const p3 = `${baseR}${withOs},}${fa}`; // restore Os

console.log('p0→p1 strip', just(128, p0, p1));
console.log('p1→p2 76', just(128, p1, p2));
console.log('p2→p3 restore', just(128, p2, p3));
