import fs from 'fs';
import { just, ensure, hypFor } from './ch19-lab';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  Array<{ hypothesis: { left: string; right: string } | null; then: string[]; base: string[] }>
>;
const k = Object.keys(ind).find((x) => x.includes('148'))!;
console.log('key', k);
const p = ind[k]![0]!;
console.log('hyp', p.hypothesis);
console.log('hypFor', hypFor(148));
console.log('then len', p.then.length);
p.then.slice(-5).forEach((s, i) => console.log('tail', p.then.length - 5 + i, ensure(s).slice(0, 160)));

// Count how many induction proofs exist
let n = 0;
for (const [kk, arr] of Object.entries(ind)) {
  for (const pp of arr) {
    if (pp.hypothesis) {
      n++;
      const L = pp.hypothesis.left;
      if (/\\P[ns]/.test(L)) {
        console.log('\n', kk.slice(0, 90));
        console.log(' L', L.slice(0, 100));
        console.log(' t0', ensure(pp.then[0] ?? '').slice(0, 100));
        console.log(' tLast', ensure(pp.then[pp.then.length - 1] ?? '').slice(0, 100));
      }
    }
  }
}
console.log('total hyps', n);

// Try: collapse nPu+In Ps → In Pn via gathering only i1 nPu next to In Ps
{
  console.log('\n=== gather i1 nPu then convert ===');
  const hyp = hypFor(148);
  const a = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const mid = ensure(
    `,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const b = ensure(
    `,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  console.log('a→mid', just(148, a, mid, hyp));
  console.log('mid→b', just(148, mid, b, hyp));
  console.log('a→b', just(148, a, b, hyp));

  // only i1 nPu + In Ps
  const s1 = ensure(`,i_1 \\nPu, \\In \\Ps i_1,`);
  const s2 = ensure(`,\\In \\Pn i_1,`);
  console.log('bare', just(148, s1, s2, hyp));
  console.log('bare rev', just(148, s2, s1, hyp));
}
