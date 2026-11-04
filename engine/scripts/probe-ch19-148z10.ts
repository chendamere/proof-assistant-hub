import { just, hypFor, ensure, checkPath, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};
const pfx = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,';

// FAIL 143: drop j1 from true of c2c
{
  console.log('=== FAIL 143 drop true j1 ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const c2 = ensure(
    pfx +
      'i_1 \\nPu, j_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c2c = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // try true arm: j1 nPu first vs after — already first
  // try Bb{if(j1 Pu)} form
  const c2cIf = c2c.replace('\\Bb{j_1 \\Pu}', '\\Bb{if(j_1 \\Pu)}');
  const c1If = c1.replace('\\Bb{j_1 \\Pu}', '\\Bb{if(j_1 \\Pu)}');
  step('c2cIf→c1If', c2cIf, c1If);
  console.log('derived c2c→c1', matchesDerivedBbTransition(c2c, c1));
  // try focus-style weaken true
  const weak = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c2c→weak', c2c, weak);
  step('c2c→c1', c2c, c1);
  // alternate path: A→c2→ push i1 into both with j1 outside still, then 20
  const c2e = ensure(
    pfx +
      'j_1 \\nPu, \\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('c2→c2e', c2, c2e);
  step('c2e→B', c2e, B);
  // A direct with 55 differently: put both outside then...
  step('A→B', A, B);
}

// FAIL 144: fPne → C
{
  console.log('\n=== FAIL 144 ===');
  const B = ensure(s[144]!);
  const C = ensure(s[145]!);
  const fPne = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('B→fPne', B, fPne);
  const fI = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('fPne→fI/C', fPne, fI);
  step('fI=C', fI, C);
  console.log('derived fPne→fI', matchesDerivedBbTransition(fPne, fI));
  // reorder false before factor: Bb{i1 nPu}{j1 nPu, i1 nPu} won't help
  // try Bb{i1 nPu,}{j1 nPu, i1 nPu,} → factor? false doesn't start with i1 only as common if j1 first
  const fPne2 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, j_1 \\nPu, i_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('fPne→fPne2', fPne, fPne2);
  // From B: factor only Rc+Pne leaving i1, then factor i1
  const path = [B, fPne, fI];
  console.log('path', checkPath(148, path.map(ensure), hyp, true) < 0 ? 'OK' : 'broke');
}

// FAIL 145 continue from c2
{
  console.log('\n=== FAIL 145 ===');
  const C = ensure(s[145]!);
  const D = ensure(s[146]!);
  const focus = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('C→focus', C, focus);
  const c2 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('focus→c2', focus, c2);
  // 138 j1 nPu with j1 Pne? or cancel nPu with Pu somehow
  const c3 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,'
  );
  // try duplicate then 57
  const dup = ensure(
    ',i_1 \\nPu, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('focus→dup', focus, dup);
  const d2 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  // Look at null-5 / rc-5 style drop
  // try with j1 Pu introduced
  const withPu = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('focus→withPu', focus, withPu);
  // Search: what clears j1 nPu next to i1 nPu?
  const near = ensure(
    ',i_1 \\nPu, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  // move j1 nPu to front
  let cur = focus;
  const bubble = [
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',i_1 \\nPu, \\In \\Ps i_1, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',i_1 \\nPu, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',j_1 \\nPu, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
  ];
  for (let i = 0; i < bubble.length; i++) {
    if (!step(`b${i}`, cur, bubble[i]!)) break;
    cur = ensure(bubble[i]!);
    step(`b${i}→D`, cur, D);
  }
}
