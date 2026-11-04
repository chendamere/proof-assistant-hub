import { just, fingerprint } from './ch24-lab.ts';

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

// Full thm 28 rewrite using drop-dup instead of Or-from-Pnm
{
  const steps = [
    //0 start
    ',i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    //1 introduce Bb
    ',\\Bb{j \\Pn i}{,}{,},i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    //2 focus
    ',\\Bb{j \\Pn i}{,j \\Pn i,}{,},i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    //3 distribute into arms
    ',\\Bb{j \\Pn i}{,j \\Pn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //4 add nPu
    ',\\Bb{j \\Pn i}{,j \\Pn i,i \\Pne j,i \\nPs j,j \\nPu,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //5 reorder nPu
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //6 add Pnm
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //7 convert Pnm -> Pne
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //8 drop dup Pne
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //9 nPs+Ps -> Or in true arm
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,Del(j),\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //10 drop scaffolding around Or
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    //11 false arm focus / exit - matching TeX
    ',j \\nPn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    //12 reorder
    ',i \\Pne j,i \\nPs j,j \\nPn i,Del(j),i \\Ps j,',
    //13
    ',i \\Pne j,Del(j),i \\nPs j,i \\Ps j,',
    //14
    ',i \\Pne j,Del(j),\\Or,',
    //15
    ',\\Or,',
  ];
  // Check which existing TeX steps already work, and probe critical new ones
  console.log('7 convert', just(28, steps[6]!, steps[7]!));
  console.log('8 drop dup', just(28, steps[7]!, steps[8]!));
  console.log('9 to Or', just(28, steps[8]!, steps[9]!));
  console.log(
    'bare nPs Ps Or',
    just(28, ',i \\nPs j,Del(j),i \\Ps j,', ',Del(j),\\Or,')
  );
  console.log(
    'bare2',
    just(28, ',i \\nPs j,i \\Ps j,', ',\\Or,')
  );
  console.log(
    'with Pne',
    just(28, ',i \\Pne j,i \\nPs j,Del(j),i \\Ps j,', ',i \\Pne j,Del(j),\\Or,')
  );

  tryPath(28, '28 from convert to Or arm', [steps[6]!, steps[7]!, steps[8]!, steps[9]!]);

  // collapse from step9
  tryPath(28, '28 collapse after Or', [
    steps[9]!,
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ]);

  // final from TeX
  tryPath(28, '28 exit to Or', [
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',j \\nPn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,',
    ',i \\Pne j,i \\nPs j,j \\nPn i,Del(j),i \\Ps j,',
    ',i \\Pne j,Del(j),i \\nPs j,i \\Ps j,',
    ',i \\Pne j,Del(j),\\Or,',
    ',\\Or,',
  ]);
}

// 28 final: i Pne j, Del, Or → Or
{
  console.log('\n## final absorb variants');
  // or expand then collapse
  console.log(
    'expand or',
    just(28, ',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,')
  );
  const p = [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,',
    ',Del(j),i \\Pne j,i \\nPne j,',
    ',Del(j),\\Or,',
    ',\\Or,',
  ];
  tryPath(28, '28 expand-collide-absorb', p);

  // Del first via moving
  console.log('drop del with r?', just(28, ',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,Del(j),'));
  // Use Bb to focus?
  const q = [
    ',i \\Pne j,Del(j),\\Or,',
    ',\\Or,i \\Pne j,Del(j),',
    ',\\Or,',
  ];
  tryPath(28, '28 reorder into Or front', q);
}

// Check atomIntoRelBb and commonArm for 27@1
{
  console.log('\n## 27 distribute helpers');
  const A = ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},Del(j),m \\nPs j,';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  // push one atom at a time into outer
  const M1 = ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},m \\nPs j,Del(j),';
  const M2 = ',\\Bb{m \\Ps j}{,m \\nPs j,}{,\\Bb{j \\Pn m}{,m \\nPs j,}{,m \\nPs j,},},Del(j),';
  const M3 =
    ',\\Bb{m \\Ps j}{,m \\nPs j,Del(j),}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),}{,m \\nPs j,Del(j),},},';
  const M4 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  tryPath(27, '27@1 atom then Del', [A, M1, M2, M3, M4]);

  // matchesAtomIntoRelBbTrailing style - trailing atom into arms
  console.log('A->B derived?', just(27, A, B));
  console.log('A->M2', just(27, A, M2));
  console.log('M2->B', just(27, M2, B));
}
