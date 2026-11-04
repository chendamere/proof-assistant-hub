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

// 23 @4: introduce m nPs k
{
  const A = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,';
  const B = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
  console.log('\n23@4 direct', just(23, A, B));
  // probes
  const probes: [string, string][] = [
    [',j \\nPn m,j \\Pn k,', ',j \\nPn m,j \\Pn k,m \\nPs k,'],
    [',j \\nPn m,j \\Pn k,Del(j),', ',j \\nPn m,j \\Pn k,m \\nPs k,Del(j),'],
    [',j \\Pn k,j \\nPn m,', ',j \\Pn k,j \\nPn m,m \\nPs k,'],
    [',m \\nPs j,j \\nPn m,', ',m \\nPs j,j \\nPn m,m \\nPs k,'],
    [',j \\Oc k,j \\nPn m,', ',j \\Oc k,j \\nPn m,m \\nPs k,'],
    [',k \\On,j \\Pn k,j \\nPn m,', ',k \\On,j \\Pn k,j \\nPn m,m \\nPs k,'],
  ];
  for (const [a, b] of probes) console.log(just(23, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));
}

// 23 @8: introduce k nPs j from j Pnm k
{
  const A = ',m \\nPs j,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
  const B = ',m \\nPs j,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
  console.log('\n23@8 direct', just(23, A, B));
  console.log(
    'bare Pnm',
    just(23, ',j \\Pnm k,', ',j \\Pnm k,k \\nPs j,')
  );
  console.log(
    'Pnm context',
    just(23, ',j \\nPu,j \\Pn k,j \\Pnm k,', ',j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,')
  );
  console.log(
    'with Del',
    just(
      23,
      ',j \\nPu,j \\Pn k,j \\Pnm k,Del(j),',
      ',j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),'
    )
  );
}

// 23 @12: drop j nPu, j Pnm k, k nPs j together
{
  const A =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),m \\nPs k,k \\Os,';
  const B = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
  // drop one at a time reverse of introduction
  const M1 =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,';
  const M2 =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
  tryPath(23, '23@12 drop stepwise', [A, M1, M2, B]);
}

// 23 @14: m nPs k -> m nPs j given k Ps j
{
  const A =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs k,k \\Os,';
  const B =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Ps j,m \\nPs j,k \\Os,';
  console.log('\n23@14', just(23, A, B));
  console.log('bare subst', just(23, ',k \\Ps j,m \\nPs k,', ',k \\Ps j,m \\nPs j,'));
  console.log('bare2', just(23, ',m \\nPs k,k \\Ps j,', ',m \\nPs j,k \\Ps j,'));
  // maybe need contiguous
  const M1 =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Ps j,k \\Os,';
  const M2 =
    ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs j,k \\Ps j,k \\Os,';
  tryPath(23, '23@14 reorder subst reorder', [A, M1, M2, B]);
}

// 28 Or collide - find rule for Pnm + Pne
{
  console.log('\n## 28 collide library');
  const probes: [string, string][] = [
    [',j \\Pnm i,i \\Pne j,', ',\\Or,'],
    [',i \\Pne j,j \\Pnm i,', ',\\Or,'],
    [',j \\Pnm i,i \\Pne j,', ',j \\Pnm i,i \\Pne j,\\Or,'],
    [',j \\Pn i,j \\Pnm i,i \\Pne j,', ',j \\Pn i,\\Or,'],
    [',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,', ',j \\nPu,j \\Pn i,\\Or,'],
    [',j \\Pnm i,', ',i \\Pne j,'],
    [',j \\Pnm i,', ',i \\Pne j,j \\Pnm i,'],
    [',i \\Pne j,', ',i \\Pne j,j \\Pnm i,'],
  ];
  for (const [a, b] of probes) console.log(just(28, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));
}

// 28 final absorb path
{
  const path = [
    ',i \\Pne j,Del(j),\\Or,',
    ',Del(j),\\Or,', // drop Pne - failed earlier
    ',\\Or,',
  ];
  // try: reorder Del past Or first? 
  // Or: drop via number-equal after moving Pne next to Or without Del
  const p2 = [
    ',i \\Pne j,Del(j),\\Or,',
    ',i \\Pne j,\\Or,Del(j),', // failed
    ',\\Or,Del(j),',
    ',\\Or,',
  ];
  // maybe Del can move: use thm about Del absorbing?
  console.log('del or commute', just(28, ',Del(j),\\Or,', ',\\Or,Del(j),'));
  console.log('pne del or -> del or', just(28, ',i \\Pne j,Del(j),\\Or,', ',Del(j),\\Or,'));
  // expand?
  console.log(
    'via Bb',
    just(28, ',i \\Pne j,Del(j),\\Or,', ',\\Bb{i \\Ps j}{,}{,},i \\Pne j,Del(j),\\Or,')
  );
}
