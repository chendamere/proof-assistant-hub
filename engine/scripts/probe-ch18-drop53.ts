import { just, stepsFor, hypFor, ensure, checkPath } from './ch18-lab';
import { E, Bb, IPn, inP, jnP, iOn, RC, jP } from './ch18-notation';
import * as CF from '../src/inferenceRules/caseFocus';

const hyp = hypFor(53, 0);
const from = stepsFor(53, 'then', 0)[14]!;
const to = stepsFor(53, 'then', 0)[15]!;
console.log('from', ensure(from));
console.log('to  ', ensure(to));

// after align both inP front
const t0 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP]));
const t1 = E(IPn, inP, inP, Bb(jP, [iOn, RC, jP], [iOn, jnP, RC, jP]));
const t2 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [iOn, jnP, RC, jP]));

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

console.log('t1->t2 derived?', who(t1, t2), just(53, t1, t2, hyp));

// Try: from false, move inP next to matching true position then use something
// Copy true's structure: drop false inP when outer+true witness
// Extend idea: matchesPeDrop with unary nPu witness outside

// Path: pull both (t1), push both back via jnubifi except we first drop one outer
const t1b = E(IPn, inP, Bb(jP, [iOn, RC, jP], [iOn, jnP, RC, jP])); // collapse dup outer first
console.log('t1->t1b', just(53, t1, t1b, hyp));
const t1c = E(IPn, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP])); // jnubifi consume remaining outer
console.log('t1b->t1c', just(53, t1b, t1c, hyp));
// then we need to get outer back and drop false - not helpful

// Try atomInto from outer into true only
console.log('t1->t2 atom', CF.matchesAtomIntoRelBbTrailing(ensure(t1), ensure(t2)));

// Manual: use create sandwich - put inP into true via trailing atom into Bb
const trail = E(IPn, inP, Bb(jP, [iOn, RC, jP, inP], [iOn, jnP, RC, jP]), inP);
console.log('t1->trail?', just(53, t1, trail, hyp), who(t1, trail));

// Look at fill for 53.15 which is next hop after 14 - maybe 14 should go further
const s = stepsFor(53, 'then', 0);
console.log('\nsteps 12-16:');
for (let k = 12; k <= 16; k++) console.log(k, ensure(s[k]!));

// Maybe skip the bad fill's interpretation: build full path from 14 to 15 with known working 54-style
// 53 already has inP in TRUE. So:
// 1. align false inP to front (t0)
// 2. jnubifi pull both → t1  
// 3. need push into true only

// Is there mnucij / similar that deletes false inP when true has it?
const midFalsy = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [iOn, inP, jnP, RC, jP]));
console.log('\nfrom->midFalsy', just(53, from, midFalsy, hyp));
console.log('midFalsy->to', just(53, midFalsy, to, hyp), who(midFalsy, to));

// Reorder to put false inP adjacent to true's for factor? true starts with inP, false with iOn
const aligned = t0;
console.log('aligned->to', just(53, aligned, to, hyp), who(aligned, to));
