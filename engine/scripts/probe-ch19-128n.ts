import { just } from './ch19-lab';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const r = String.raw;
const all = [...axioms, ...definitions, ...theorems];

// Search candidates that might rewrite Pe under Ps
const hits = all.filter((h) => {
  const t = h.leftSide + h.rightSide;
  return /\\Ps/.test(t) && /\\Pe/.test(t);
});
console.log('Ps+Pe count', hits.length);
for (const h of hits) {
  // focus on ones where Pe arguments differ L vs R
  const lp = [...h.leftSide.matchAll(/(\w+)\s*\\Pe\s*(\w+)/g)].map((m) => m[0]);
  const rp = [...h.rightSide.matchAll(/(\w+)\s*\\Pe\s*(\w+)/g)].map((m) => m[0]);
  if (lp.join() !== rp.join() || /\\Bb|\\Blb/.test(h.leftSide + h.rightSide)) {
    console.log(h.id);
    console.log(' L', h.leftSide);
    console.log(' R', h.rightSide);
  }
}

// Try specific known patterns
const tests: Array<[string, string, string]> = [
  ['Ps then Pe subst', r`,j_0 \Ps j_1, i_0 \Pe j_0,`, r`,j_0 \Ps j_1, i_0 \Pe j_1,`],
  ['Pe then Ps', r`,i_0 \Pe j_0, j_0 \Ps j_1,`, r`,i_0 \Pe j_1, j_0 \Ps j_1,`],
  ['both Ps', r`,i_0 \Ps i_1, j_0 \Ps j_1, i_0 \Pe j_0,`, r`,i_0 \Ps i_1, j_0 \Ps j_1, i_0 \Pe j_1,`],
  ['Bb cond', r`,j_0 \Ps j_1, \Bb{i_0 \Pe j_0}{,\Tc a,}{,\Tc b,},`, r`,j_0 \Ps j_1, \Bb{i_0 \Pe j_1}{,\Tc a,}{,\Tc b,},`],
  [
    'in arm',
    r`,\Bb{i_0 \Pe j_0}{,j_0 \Ps j_1, \Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_3,},}{,},`,
    r`,\Bb{i_0 \Pe j_0}{,j_0 \Ps j_1, \Bb{i_0 \Pe j_1}{,\Tc c_1,}{,\Tc c_3,},}{,},`,
  ],
  [
    'with i Ps too',
    r`,\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1, j_0 \Ps j_1, \Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_3,},}{,},`,
    r`,\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1, j_0 \Ps j_1, \Bb{i_0 \Pe j_1}{,\Tc c_1,}{,\Tc c_3,},}{,},`,
  ],
];
for (const [n, a, b] of tests) console.log(n, just(128, a, b));
