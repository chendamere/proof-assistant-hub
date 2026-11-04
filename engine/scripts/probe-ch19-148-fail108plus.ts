import { just, hypFor, ensure, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const p = (s: string) => ensure(s);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// 108 bubble
{
  console.log('=== 108 ===');
  const path = [
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), i_2 \\nPu, j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_2 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), j_2 \\nPu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_1 \\nPu, j_2 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\nPu, j_2 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
  ];
  console.log('108', checkPath(148, path, hyp, true) < 0 ? 'OK' : 'FAIL');
}

// 109 transfer via 138
{
  console.log('\n=== 109 ===');
  const path = [
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
  ];
  // wait - j2→j1 needs j1 Pne adjacent to j2 nPu
  const path2 = [
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
  ];
  // Fix j transfer: after i2→i1, need j1 Pne next to j2 nPu
  const path3 = [
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
    p(`,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`),
  ];
  const f = checkPath(148, path3, hyp, true);
  console.log('109', f < 0 ? 'OK' : 'broke ' + f);
}

// 110 dedup
{
  console.log('\n=== 110 ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const m1 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→m1', A, m1);
  step('m1→B', m1, B);
  // try inuinui reverse / drop
  step('direct', A, B);
  const m2 = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('A→drop i1 dup', A, m2);
}

// 111 Bb intro: sifiu then distribute
{
  console.log('\n=== 111 ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const B = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
  );
  const empty = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{,},`
  );
  step('A→empty', A, empty);
  step('empty→B', empty, B);
  console.log('empty→B der', matchesDerivedBbTransition(empty, B));
  // bifiu add j1 nPu to false of something?
  // Push nPu into Bb via derived after creating Bb with content from factor reverse
  const mid = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
  );
  step('A→mid factor reverse?', A, mid);
  console.log('A→mid der', matchesDerivedBbTransition(A, mid));
  step('mid→B drop true j1 nPu', mid, B);
}

// 112 factor + 113 drop
{
  console.log('\n=== 112-113 ===');
  const A = p(
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
  );
  const B = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const C = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('112', A, B);
  console.log('112 der', matchesDerivedBbTransition(A, B));
  // stepwise factor
  const f1 = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},`
  );
  step('A→f1 factor i1 nPu', A, f1);
  console.log('A→f1 der', matchesDerivedBbTransition(A, f1));
  const f2 = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('f1→f2/B', f1, B);
  console.log('f1→B der', matchesDerivedBbTransition(f1, B));
  step('113', B, C);
  console.log('113 der', matchesDerivedBbTransition(B, C));
  // bifiu reverse / sifiu reverse to drop empty Bb with j1 nPu in false
  const d1 = p(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  step('B→d1 drop false nPu', B, d1);
  step('d1→C drop empty Bb', d1, C);
}
