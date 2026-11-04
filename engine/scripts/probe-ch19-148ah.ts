import fs from 'fs';
import { ensure, just } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { axioms } from '../../../src/data/axioms';
import { definitions } from '../../../src/data/definitions';
import { theorems } from '../../../src/data/theorems';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  Array<{ hypothesis: { left: string; right: string }; then: string[] }>
>;

const k = Object.keys(ind).find((x) => x.includes('Recursive_Function_Rc::52::'))!;
const p = ind[k]![0]!;
const openL = ensure(p.then[0]!); // starts opened
const hyp = { leftSide: p.hypothesis.left, rightSide: p.hypothesis.right };
const openHyp = {
  leftSide: ensure(`,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Ps i_2, j_1 \\Ps j_2, Rc(i_1;j_1), Rc(i_2;j_2),`),
  rightSide: ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Ps i_2, j_1 \\Ps j_2, Rc(i_1;j_1), Rc(i_2;j_2), i_1 \\Ps i_2, j_1 \\Ps j_2,`
  ),
};

console.log('then len', p.then.length);
for (let i = 0; i < p.then.length - 1; i++) {
  const a = ensure(p.then[i]!);
  const b = ensure(p.then[i + 1]!);
  const raw = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, {});
  const open = checkInferenceRules(a, b, openHyp.leftSide, openHyp.rightSide, {});
  if (raw.match || open.match) {
    console.log(`HYP at ${i}`, raw.match ? 'raw' : '', open.match ? 'open' : '');
    console.log('A', a.slice(0, 160));
    console.log('B', b.slice(0, 160));
  }
}

// Check last hop
{
  const i = p.then.length - 2;
  const a = ensure(p.then[i]!);
  const b = ensure(p.then[i + 1]!);
  console.log('\nlast hop', i);
  console.log('A', a);
  console.log('B', b);
  console.log('raw', checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, {}).match);
  console.log('open', checkInferenceRules(a, b, openHyp.leftSide, openHyp.rightSide, {}).match);
  // library?
  console.log('just148-style unavailable; scan theorems for match...');
}

// Scan ALL rules for In Ps → In Pn with nPu
{
  console.log('\n=== rules involving both Pn and Ps ===');
  const all = [...axioms, ...definitions, ...theorems];
  for (const r of all) {
    const L = r.leftSide ?? '';
    const R = r.rightSide ?? '';
    const hasPs = (s: string) => /\\In\s*\\Ps/.test(s) || /\\Ps\s*\\In/.test(s);
    const hasPn = (s: string) => /\\In\s*\\Pn/.test(s) || /\\Pn\s*\\In/.test(s);
    if ((hasPs(L) && hasPn(R)) || (hasPn(L) && hasPs(R))) {
      console.log(r.id);
      console.log(' L', L.slice(0, 100));
      console.log(' R', R.slice(0, 100));
    }
  }
}
