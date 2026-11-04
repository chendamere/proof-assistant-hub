import { just, ensure, hypFor } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';

const openL = ensure(
  `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
);
const openR = ensure(
  `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const openHyp = { leftSide: openL, rightSide: openR };

const step = (l: string, a: string, b: string, hyp = openHyp) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

console.log('bare open hyp', checkInferenceRules(openL, openR, openL, openR, {}).match);

// From fail52 B / current around In Ps with nPu/On before Pne:
// get to openL shape then hyp
{
  console.log('\n=== path to open hyp ===');
  // After fail52 we have:
  const A = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  // Need: i1 nPu, In Ps, Pne, Rc  (drop or move other nPu/On away? Or keep them outside the hyp pattern)
  // Actually hyp can match with CONTEXT - extras outside the matched span.
  // Try: move i1 nPu before In Ps, keep others after Rc or between?
  const m1 = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('A→m1', A, m1);
  // Try hyp if extras are after the core
  const core = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On,`
  );
  const coreR = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On,`
  );
  console.log('hyp core+ctx', checkInferenceRules(core, coreR, openL, openR, {}).match);
  step('hyp core', core, coreR);

  // Bubble Pne next to In Ps while i1 nPu is front
  // From m1: i1 nPu, In Ps, i2 nPu, On..., Pne, Rc
  // Move Pne left next to In Ps
  let cur = m1;
  const bubble = [
    `,i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  ];
  // better: move block of Pne+Rc together, or move nPu/On after Rc
  const toCore = [
    // move j2 On past Pne? Actually move all nPu/On after Rc one by one
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
  ];
  // From m1 swap i2 nPu with nothing - move i2 nPu toward end past Rc
  const path = [
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`,
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On,`,
  ];
  // stepwise move each atom past Pne Rc
  const atoms = ['i_2 \\nPu', 'i_1 \\On', 'i_2 \\On', 'j_1 \\nPu', 'j_2 \\nPu', 'j_1 \\On', 'j_2\\On'];
  // start m1: i1 nPu, In Ps, [atoms], Pne, Rc
  // goal: i1 nPu, In Ps, Pne, Rc, [atoms]
  const prefix = 'i_1 \\nPu, \\In \\Ps i_1';
  const suffix = 'i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2)';
  let mid = atoms.map((a) => a);
  cur = ensure(`,${prefix}, ${mid.join(', ')}, ${suffix},`);
  console.log('start', cur);
  console.log('=m1?', cur === m1, m1);
  // Bubble last mid atom past suffix one atom at a time - actually bubble whole mid past suffix by moving rightmost mid atom through suffix
  // Simpler: move Pne block left through mid (we know 106/72 work for Pne)
  // Or move each mid atom right through Pne then Rc (21/6/37 style)

  // Try moving i2 nPu right past one Pne
  const t1 = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_2 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  // too big a jump. Adjacent:
  const u1 = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\On, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('m1→u1 swap i2nPu i1On', m1, u1);

  // Actually look at current tex target after fail52 - it goes to In Pn. Instead rewrite tex to:
  // bubble to openL (+ optional ctx after), hyp, then continue to existing post-hyp In Ps form.
}

// Check: does raw InPn hyp match when we have ONLY In Pn contiguous (current tex path)?
// We already know yes. So Ps→Pn is the blocker.
// Alternative: rewrite tex to remove In Pn bridge; use openHyp in verification.
// Parent said hyp was fixed to add goal - they use hypFor which is InPn.
// So for just() to pass with hypFor, we NEED In Pn form at discharge.

// Therefore we MUST solve Ps↔Pn OR change how hyp is applied in the probe/checker.
// Check soft/derived for induction open:
console.log('\n=== search derived ===');
const { matchesDerivedBbTransition } = require('../src/inferenceRules/caseFocus');
console.log('derived bare?', matchesDerivedBbTransition(openL, ensure(`,\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`)));
