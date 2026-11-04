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

// Use thm-17 to get k nPs j / k Ps j instead of Pnm scaffolding
{
  const start = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),k \\Os,';
  tryPath(23, '23 via thm17', [
    start,
    ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,', // bubble - known
    // apply thm17 on j Pn k, Del
    ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,k \\nPs j,Del(j),k \\Ps j,k \\Os,',
  ]);
  console.log(
    'thm17 in context',
    just(
      23,
      ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,',
      ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,k \\nPs j,Del(j),k \\Ps j,k \\Os,'
    )
  );
  console.log(
    'thm17 bare',
    just(23, ',j \\Pn k,Del(j),', ',j \\Pn k,k \\nPs j,Del(j),k \\Ps j,')
  );
  console.log(
    'thm17 bare2',
    just(23, ',j \\Pn k,Del(j),', ',k \\nPs j,Del(j),k \\Ps j,')
  );
}

// m nPs k from j nPn m + k?
{
  const probes: [string, string][] = [
    [',j \\nPn m,k \\Ps j,', ',j \\nPn m,k \\Ps j,m \\nPs k,'],
    [',j \\nPn m,k \\Ps j,', ',m \\nPs k,j \\nPn m,k \\Ps j,'],
    [',j \\nPn m,k \\nPs j,', ',j \\nPn m,k \\nPs j,m \\nPs k,'],
    [',j \\nPn m,j \\Ps k,', ',j \\nPn m,j \\Ps k,m \\nPs k,'],
    [',m \\nPs j,k \\Ps j,', ',m \\nPs j,k \\Ps j,m \\nPs k,'],
    [',m \\nPs j,k \\Ps j,', ',m \\nPs k,k \\Ps j,'], // subst?
    [',m \\nPs j,j \\Ps k,', ',m \\nPs j,j \\Ps k,m \\nPs k,'],
    [',m \\nPs j,j \\Ps k,', ',m \\nPs k,j \\Ps k,'],
    // identical-48 area
    [',m \\nPs j,k \\Ps j,m \\nPs k,', ',m \\nPs j,k \\Ps j,'],
    [',k \\Ps j,m \\nPs k,', ',k \\Ps j,m \\nPs j,m \\nPs k,'],
    [',k \\Ps j,m \\nPs k,m \\nPs j,', ',k \\Ps j,m \\nPs j,'],
  ];
  console.log('\n## m nPs k probes');
  for (const [a, b] of probes) console.log(just(23, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));
}

// Drop nPu via thm0 reverse  
{
  console.log('\n## drop scaffolding');
  console.log('thm0', just(23, ',j \\Pn k,', ',j \\Pn k,j \\nPu,'));
  console.log('thm0rev', just(23, ',j \\Pn k,j \\nPu,', ',j \\Pn k,'));
  console.log('more172', just(23, ',j \\nPu,j \\Pn k,', ',j \\nPu,j \\Pn k,j \\Pnm k,'));
  console.log('more172rev', just(23, ',j \\nPu,j \\Pn k,j \\Pnm k,', ',j \\nPu,j \\Pn k,'));
  // k nPs j from Pnm?
  console.log('pnm to nps', just(23, ',j \\Pnm k,', ',j \\Pnm k,k \\nPs j,'));
  console.log('continuity?', just(23, ',j \\nPu,j \\Pn k,j \\Pnm k,', ',j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,'));
}
