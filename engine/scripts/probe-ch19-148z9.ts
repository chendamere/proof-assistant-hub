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

// FAIL 143: c2 → c1 via 20/53
{
  console.log('=== FAIL 143 ===');
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const c2 = ensure(
    pfx +
      'i_1 \\nPu, j_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const c2c = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // from c2c drop j1 from true only (53 reverse / bifiu)
  const c2d = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('A→c2', A, c2);
  step('c2→c2c', c2, c2c);
  step('c2c→c2d/c1', c2c, c1);
  step('c2c→c2d', c2c, c2d);
  step('c2d=c1', c2d, c1);
  step('c1→B', c1, B);
  // direct A→B path check
  const path = [A, c2, c2c, c1, B];
  console.log('path', checkPath(148, path, hyp, true) < 0 ? 'OK' : 'broke');
}

// FAIL 144: explore factor
{
  console.log('\n=== FAIL 144 ===');
  const B = ensure(s[144]!);
  const C = ensure(s[145]!);
  // Reorder false: j1 nPu, i1 nPu
  const r1 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('B→r1', B, r1);
  // Factor with if(
  const Bif = B.replace('\\Bb{j_1 \\Pu}', '\\Bb{if(j_1 \\Pu)}');
  const Cif = C.replace('\\Bb{j_1 \\Pu}', '\\Bb{if(j_1 \\Pu)}');
  console.log('B ensure if', ensure(Bif) === B);
  step('B→C if', Bif, Cif);
  console.log('derived Bif→Cif', matchesDerivedBbTransition(ensure(Bif), ensure(Cif)));
  console.log('derived B→C', matchesDerivedBbTransition(B, C));

  // Factor Rc first from both arms (keeping i1 nPu in arms)
  const fRc = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2,}, Rc(i_1; j_1), Rc(i_2; j_2),'
  );
  step('B→fRc', B, fRc);
  console.log('derived B→fRc', matchesDerivedBbTransition(B, fRc));

  // Factor Pne from arms
  const fPne = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('B→fPne', B, fPne);
  console.log('derived B→fPne', matchesDerivedBbTransition(B, fPne));

  // One-atom factor i1 nPu only
  const fI = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('B→fI', B, fI);
  console.log('derived B→fI', matchesDerivedBbTransition(B, fI));

  // Try factor empty true by first making true = false without j1? 
  // Use create-copy / Os path from library 82?
}

// FAIL 145 drop j1 nPu
{
  console.log('\n=== FAIL 145 ===');
  const focus = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  const D = ensure(s[146]!);
  // try 57 and friends
  const cands = [
    ',i_1 \\nPu, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',i_1 \\nPu, \\In \\Ps i_1, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\Pne i_2, Rc(i_1; j_1), Rc(i_2; j_2), j_1 \\Pne j_2,',
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
  ];
  for (let i = 0; i < cands.length; i++) {
    step(`focus→c${i}`, focus, cands[i]!);
    step(`c${i}→D`, cands[i]!, D);
  }
}
