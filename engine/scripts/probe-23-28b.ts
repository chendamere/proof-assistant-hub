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

// 28 Or collide via Pne-Pnm-opposite
{
  const start =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const goal =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const M1 =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const M2 =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 convert then Or', [start, M1, M2]);
  // after reorder first (from earlier)
  const S0 =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const S1 =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const S2 =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 reorder convert Or', [S0, S1, S2, goal]);

  console.log('dup Pne to Or', just(28, ',i \\Pne j,i \\Pne j,', ',\\Or,'));
  console.log('dup Pne drop', just(28, ',i \\Pne j,i \\Pne j,', ',i \\Pne j,'));
  console.log('opposite', just(28, ',j \\Pnm i,', ',i \\Pne j,'));
  console.log('opposite with both', just(28, ',j \\Pnm i,i \\Pne j,', ',i \\Pne j,i \\Pne j,'));
  console.log('opposite reverse both', just(28, ',j \\Pnm i,i \\Pne j,', ',j \\Pnm i,j \\Pnm i,'));
}

// 28 collapse: drop Pn then nPu (worked earlier as C1->C1b->C3)
{
  tryPath(28, '28 full collapse', [
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,j \\nPu,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
    ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ]);
}

// 28 final: need to drop i Pne j and Del into Or
{
  // Via introducing Bb then?
  console.log('\n28 final more');
  console.log('r6', just(28, ',Del(j),\\Or,', ',\\Or,'));
  console.log('drop pne beside or', just(28, ',i \\Pne j,\\Or,', ',\\Or,'));
  // Can we reorder Del past Or using something?
  // Maybe: i Pne j, Del, Or → i Pne j, Or  (drop Del into Or via r-6 style?) 
  console.log('drop del beside or with pne', just(28, ',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,'));
  // expand Or?
  console.log(
    'or expand',
    just(28, ',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,')
  );
}

// 23 introduce m nPs k — try subnode / create rules
{
  console.log('\n## 23 intro m nPs k');
  const probes: [string, string][] = [
    [',j \\Oc k,j \\nPn m,', ',j \\Oc k,m \\nPs k,j \\nPn m,'],
    [',j \\Oc k,k \\On,j \\nPn m,', ',j \\Oc k,k \\On,m \\nPs k,j \\nPn m,'],
    [',j \\Oc k,j \\Pn k,j \\nPn m,', ',j \\Oc k,j \\Pn k,m \\nPs k,j \\nPn m,'],
    [',j \\nPn m,m \\nPs j,', ',j \\nPn m,m \\nPs j,m \\nPs k,'],
    [',j \\nPn m,', ',j \\nPn m,m \\nPn k,'],
    [',j \\nPn m,j \\Pn k,', ',j \\nPn m,m \\nPn k,j \\Pn k,'],
    [',j \\nPn m,j \\Pn k,', ',m \\nPn k,j \\nPn m,j \\Pn k,'],
    [',j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,', ',j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,'],
    // maybe need j Ps k first
    [',j \\Pn k,j \\nPn m,', ',j \\Pn k,j \\Ps k,j \\nPn m,'],
    [',j \\Ps k,j \\nPn m,', ',j \\Ps k,j \\nPn m,m \\nPs k,'],
    [',j \\nPn m,j \\Ps k,', ',j \\nPn m,m \\nPs k,j \\Ps k,'],
  ];
  for (const [a, b] of probes) console.log(just(23, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));
}

// 23 @8 introduce k nPs j
{
  console.log('\n## 23 intro k nPs j');
  const probes: [string, string][] = [
    [',j \\Pnm k,', ',k \\nPs j,'],
    [',j \\Pnm k,', ',j \\Pnm k,k \\nPs j,'],
    [',j \\Pnm k,j \\nPu,', ',j \\Pnm k,k \\nPs j,j \\nPu,'],
    [',j \\nPu,j \\Pnm k,', ',j \\nPu,j \\Pnm k,k \\nPs j,'],
    [',j \\Pn k,j \\Pnm k,', ',j \\Pn k,j \\Pnm k,k \\nPs j,'],
    [',j \\Pnm k,k \\nPs j,', ',j \\Pnm k,'],
    [',k \\nPs j,', ',j \\Pnm k,'],
  ];
  for (const [a, b] of probes) console.log(just(23, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));
}

// 23 @12 drop nPu - need contiguous with something?
{
  console.log('\n## 23 drop nPu / nPs');
  console.log(
    'drop nPsj',
    just(23, ',j \\Pnm k,k \\nPs j,', ',j \\Pnm k,')
  );
  console.log(
    'drop nPu alone',
    just(23, ',j \\nPu,j \\Pn k,', ',j \\Pn k,')
  );
  console.log(
    'drop nPu with Pnm',
    just(23, ',j \\nPu,j \\Pn k,j \\Pnm k,', ',j \\Pn k,j \\Pnm k,')
  );
  console.log(
    'drop nPu thm0 rev',
    just(23, ',j \\Pn k,j \\nPu,', ',j \\Pn k,')
  );
}

// 23 @14 subst
{
  console.log('\n## 23@14 subst');
  const probes: [string, string][] = [
    [',k \\Ps j,m \\nPs k,', ',k \\Ps j,m \\nPs j,'],
    [',m \\nPs k,k \\Ps j,', ',m \\nPs j,k \\Ps j,'],
    [',k \\Ps j,m \\nPs k,', ',m \\nPs j,k \\Ps j,'],
    [',m \\nPs k,k \\Ps j,', ',k \\Ps j,m \\nPs j,'],
    [',m \\nPs k,k \\Ps j,', ',m \\nPs k,m \\nPs j,k \\Ps j,'],
    [',m \\nPs k,k \\Ps j,m \\nPs j,', ',m \\nPs j,k \\Ps j,'],
    [',m \\nPs j,m \\nPs k,k \\Ps j,', ',m \\nPs j,k \\Ps j,'],
  ];
  for (const [a, b] of probes) console.log(just(23, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));
}
