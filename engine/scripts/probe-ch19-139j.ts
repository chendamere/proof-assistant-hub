import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(139, 'flat');

// FAIL@21: Or → Pu+nPu+Pe (reverse of fold)
{
  const L = s[21]!;
  const R = s[22]!;
  console.log('\n=== FAIL@21 Or unfold ===');
  const m1 = L.replace('{, \\Or,}', '{, i_0 \\Pu, i_0 \\nPu,}');
  const m2 = m1.replace('{, i_0 \\Pu, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}');
  console.log('L→m1 Or→Pu nPu', just(139, L, m1));
  console.log('m1→m2 intro Pe', just(139, m1, m2));
  console.log('m2→R', just(139, m2, R), ensure(m2) === ensure(R));
  // alt: Or → Pe+Or → Pe+Pu+nPu → reorder
  const a1 = L.replace('{, \\Or,}', '{, i_0 \\Pe j_0, \\Or,}');
  const a2 = a1.replace('{, i_0 \\Pe j_0, \\Or,}', '{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}');
  const a3 = a2.replace('{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}', '{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}');
  console.log('L→a1 intro Pe', just(139, L, a1));
  console.log('a1→a2 Or unfold', just(139, a1, a2));
  console.log('a2→a3 reorder', just(139, a2, a3));
  console.log('a3→R', just(139, a3, R), ensure(a3) === ensure(R));
}

// FAIL@22: i0 nPu → j0 nPu under Pe
{
  const L = s[22]!;
  const R = s[23]!;
  console.log('\n=== FAIL@22 nPu via Pe ===');
  console.log('direct', just(139, L, R));
  // try swap Pe next to nPu then subst
  const m1 = L.replace(
    '{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}',
    '{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}'
  );
  const m2 = m1.replace(
    '{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}',
    '{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}'
  );
  const m3 = m2.replace(
    '{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}',
    '{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}'
  );
  console.log('L→m1', just(139, L, m1));
  console.log('m1→m2', just(139, m1, m2));
  console.log('m2→m3', just(139, m2, m3));
  console.log('m3→R', just(139, m3, R), ensure(m3) === ensure(R));
}

// FAIL@23: factor j0 nPu out of Bb
{
  const L = s[23]!;
  const R = s[24]!;
  console.log('\n=== FAIL@23 factor j0 nPu ===');
  console.log('direct', just(139, L, R));
}

// FAIL@28: drop Ps + bubble nPu
{
  const L = s[28]!;
  const R = s[29]!;
  console.log('\n=== FAIL@28 Ps drop + bubble ===');
  console.log('direct', just(139, L, R));
  const m1 = L.replace(', j \\Ps j_0,  j \\nPu,', ', j \\nPu,');
  console.log('L→m1 drop Ps', just(139, L, m1));
  const m2 = rSwap(m1);
  console.log('m1→m2 bubble', just(139, m1, m2));
  console.log('m2→R', just(139, m2, R), ensure(m2) === ensure(R));
  // stepwise bubble
  let cur = m1;
  const targets = [
    `,i \\Oc i_0, j \\Oc j_0, j \\nPu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\nPu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\nPu, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\nPu, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, j \\nPu,`,
  ];
  for (let i = 0; i < targets.length; i++) {
    const nxt = targets[i]!;
    console.log(`bubble ${i}`, just(139, cur, nxt));
    cur = nxt;
  }
  console.log('final→R', just(139, cur, R), ensure(cur) === ensure(R));
}

function rSwap(x: string) {
  return x; // placeholder
}
