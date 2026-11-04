import { stepsFor, just, ensure, fingerprint } from './ch19-lab';

const s = stepsFor(148, 'flat');
const fails = [4, 9, 11, 12, 17, 20, 23, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40];

function tryMids(label: string, A: string, B: string, mids: string[]) {
  console.log(`\n=== ${label} ===`);
  let cur = A;
  let ok = true;
  for (let i = 0; i < mids.length; i++) {
    const j = just(148, cur, mids[i]!);
    console.log(` mid${i}: ${j ?? 'FAIL'}`);
    if (!j) {
      ok = false;
      break;
    }
    cur = mids[i]!;
  }
  if (ok) {
    const j = just(148, cur, B);
    console.log(` →B: ${j ?? 'FAIL'}`);
  }
}

// FAIL 4: introduce trailing goal Pne pair
{
  const A = s[4]!;
  const B = s[5]!;
  console.log('A4', ensure(A));
  console.log('B5', ensure(B));
  // try: reorder then use identity-ish; or introduce one Pne then other
  const cands = [
    ',j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, i_1 \\Pne i_2,',
    ',j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, j_1 \\Pne j_2,',
    ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu,',
    ',i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, \\sim, i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',j_1 \\Pne j_2, i_1 \\Pne i_2, i_2 \\Pu, i_2 \\Pu,',
  ];
  for (const m of cands) {
    const j1 = just(148, A, m);
    const j2 = just(148, m, B);
    if (j1 || j2) console.log(`cand ${j1 ?? '-'} / ${j2 ?? '-'} :: ${m}`);
  }
}

// FAIL 9: case transition Pu goal → Pn premise
{
  const A = s[9]!;
  const B = s[10]!;
  console.log('\nA9', ensure(A));
  console.log('B10', ensure(B));
}

// FAIL 11: Pn → nPu Ps
{
  const A = s[11]!;
  const B = s[12]!;
  console.log('\nA11', ensure(A));
  console.log('B12', ensure(B));
  const cands = [
    ',\\In \\Pn i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',i_1 \\nPu, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
    ',i_1 \\nPu, \\In \\Ps i_1, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
  ];
  for (const m of cands) {
    const j1 = just(148, A, m);
    const j2 = just(148, m, B);
    if (j1 || j2) console.log(`cand11 ${j1 ?? '-'} / ${j2 ?? '-'} :: ${m}`);
  }
}

// FAIL 12: reorder nPu
{
  const A = s[12]!;
  const B = s[13]!;
  console.log('\nA12', ensure(A));
  console.log('B13', ensure(B));
}
