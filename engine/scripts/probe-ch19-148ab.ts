import { stepsFor, just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// finish fail51 from r3
{
  console.log('=== fail51 finish ===');
  const p = (tail: string) =>
    ensure(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ${tail}`);
  const r3 = p('i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r4 = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_1 \\On, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r4b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_2 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r5b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, j_2 \\nPu, i_2 \\On, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const r6b = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\nPu, i_2 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  const goal = p('i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2),');
  step('r3→r4', r3, r4);
  step('r4→r4b', r4, r4b);
  step('r4b→r5b', r4b, r5b);
  step('r5b→r6b', r5b, r6b);
  step('r6b→goal', r6b, goal);
}

// Ps→Pn variants
{
  console.log('\n=== Ps→Pn ===');
  const left = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const right = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('direct', left, right);
  // via Ps In / operator first
  const m1 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\Ps \\In i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('InPs→PsIn', left, m1);
  const m2 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\Pn \\In i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('PsIn→PnIn', m1, m2);
  step('PnIn→InPn', m2, right);
  // via dropping In then adding
  const m3 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('drop InPs', left, m3);
  step('add InPn', m3, right);
  // with Pne attached differently
  const m4 = ensure(
    `,i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  step('add InPn beside', left, m4);
  step('drop InPs', m4, right);
}

// Check how base does Ps/Pn and how hyp step 54 works
{
  console.log('\n=== context around hyp ===');
  // After extracts with fail49 mids, indices shift — dump nearby once extracted
  const base = stepsFor(148, 'base');
  for (let i = 0; i < base.length - 1; i++) {
    const j = just(148, base[i]!, base[i + 1]!, null);
    if (j && (j.includes('133') || j.includes('82') || j.includes('105') || j.includes('Ps') || j.includes('Pn'))) {
      console.log(`base ${i}`, j, ensure(base[i]!).slice(0, 80), '=>', ensure(base[i + 1]!).slice(0, 80));
    }
  }
}

// Look at then step that currently passes 53→54? wait 53 fails. Check 54→55
{
  const s = stepsFor(148, 'then');
  // find In Pn steps in current then (before re-extract)
  for (let i = 0; i < s.length; i++) {
    const e = ensure(s[i]!);
    if (e.includes('\\Pn') || (e.includes('\\Ps') && e.includes('\\nPu') && !e.includes('\\Bb'))) {
      if (i >= 50 && i <= 58) console.log(i, e.slice(0, 160));
    }
  }
}
