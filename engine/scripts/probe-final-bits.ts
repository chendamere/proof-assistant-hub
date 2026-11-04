import { just, fingerprint } from './ch24-lab.ts';
import {
  matchesCommonArmFactor,
  matchesAtomIntoRelBbTrailing,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

function tryPath(thm: number, label: string, path: string[]) {
  console.log(`\n## ${label}`);
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!);
    console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fingerprint(path[i]!));
      console.log('   R', fingerprint(path[i + 1]!));
      ok = false;
    }
  }
  console.log(ok ? 'PATH OK' : 'PATH FAIL');
}

// 28: nPs+Ps Or with Del between — reorder first
{
  tryPath(28, '28 nPs Ps Or with Del', [
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\nPs j,i \\Ps j,Del(j),}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,\\Or,Del(j),}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,Del(j),}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ]);
}

// 28 final absorb
{
  tryPath(28, '28 final expand reorder drop', [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,',
    ',i \\Pne j,i \\Pne j,Del(j),i \\nPne j,',
    ',i \\Pne j,Del(j),i \\nPne j,',
    ',Del(j),\\Or,',
    ',\\Or,',
  ]);
  tryPath(28, '28 final expand drop first differently', [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,',
    ',Del(j),i \\Pne j,i \\Pne j,i \\nPne j,',
    ',Del(j),i \\Pne j,i \\nPne j,',
    ',Del(j),\\Or,',
    ',\\Or,',
  ]);
}

// 27 common arm factor checks
{
  const A = ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},Del(j),m \\nPs j,';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  console.log('\n27 factor', matchesCommonArmFactor(A, B));
  console.log('27 atom', matchesAtomIntoRelBbTrailing(A, B));
  console.log('27 derived', matchesDerivedBbTransition(A, B));

  // Push m nPs j as suffix into outer (both arms)
  const P1 = ',\\Bb{m \\Ps j}{,m \\nPs j,}{,\\Bb{j \\Pn m}{,}{,},m \\nPs j,},Del(j),';
  console.log('push nPs suffix', just(27, A.replace(',Del(j),m \\nPs j,', ',m \\nPs j,Del(j),'), P1));
  // From A directly: reorder first
  tryPath(27, '27 push suffix stepwise', [
    A,
    ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},m \\nPs j,Del(j),',
    ',\\Bb{m \\Ps j}{,m \\nPs j,}{,\\Bb{j \\Pn m}{,}{,},m \\nPs j,},Del(j),',
    ',\\Bb{m \\Ps j}{,m \\nPs j,}{,\\Bb{j \\Pn m}{,m \\nPs j,}{,m \\nPs j,},},Del(j),',
    ',\\Bb{m \\Ps j}{,m \\nPs j,Del(j),}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),}{,m \\nPs j,Del(j),},},',
    B,
  ]);
}

// 27@3 add m Ps j into true arm - like thm24 reorder trick
{
  tryPath(27, '27@3 reorder-dup style true arm', [
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ]);
}

// 27@5 drop before Or - error-code needs contiguous?
{
  tryPath(27, '27@5 drop via reorder', [
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,Del(j),j \\Pn m,\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,\\Or,}{,Del(j),m \\nPs j,},},',
  ]);
  console.log(
    'error mPs Del Or',
    just(27, ',m \\Ps j,Del(j),\\Or,', ',\\Or,')
  );
  console.log(
    'error Del Or',
    just(27, ',Del(j),\\Or,', ',\\Or,')
  );
  console.log(
    'error mPs Or',
    just(27, ',m \\Ps j,\\Or,', ',\\Or,')
  );
}

// 25@4 - try common arm / equiv-code-dist pieces
{
  const A = ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},Del(j),m \\Ps j,';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},';
  console.log('\n25 factor', matchesCommonArmFactor(A, B));
  console.log('25 derived', matchesDerivedBbTransition(A, B));

  // Push Del,m Ps j as pair via two suffix pushes after nesting fix
  tryPath(25, '25@4 suffix pushes', [
    A,
    ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},m \\Ps j,Del(j),',
    ',\\Bb{m \\Ps j}{,m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},m \\Ps j,},Del(j),',
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},m \\Ps j,Del(j),},',
    // now need to push into nested from the false-arm trailing Del,m Ps j - restructure
  ]);
}
