import { just, fingerprint } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  console.log(j ?? 'FAIL');
  return j && j !== 'thm-empty-branch-null' ? j : null;
}

console.log('=== r2Pu -> r1Pu variants ===');
const pairs: [string, string][] = [
  [',r_1 \\Pne r_2,r_2 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,'],
  [',r_1 \\Pne r_2,r_1 \\Pu,r_2 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pu,'],
  [',r_2 \\Pu,r_1 \\Pne r_2,', ',r_1 \\Pu,r_1 \\Pne r_2,'],
  [',r_1 \\Pu,r_1 \\Pne r_2,r_2 \\Pu,', ',r_1 \\Pu,r_1 \\Pne r_2,r_1 \\Pu,'],
  [',r_1 \\Pe r_2,r_2 \\Pu,', ',r_1 \\Pe r_2,r_1 \\Pu,'],
  // identical node?
  [',r_1 \\Pne r_2,r_2 \\Pc r_20,r_2 \\Pu,', ',r_1 \\Pne r_2,r_2 \\Pc r_20,r_1 \\Pu,'],
];
for (const [a, b] of pairs) {
  process.stdout.write(fingerprint(a).slice(0, 50) + ' => ');
  hop(a, b);
}

console.log('\n=== Pe drop variants ===');
const pe: [string, string][] = [
  [',r_1 \\Pu,r_1 \\Pe r_2,', ',r_1 \\Pu,'],
  [',r_1 \\Pe r_2,r_1 \\Pu,', ',r_1 \\Pu,'],
  [',r_1 \\Pe r_2,r_1 \\Pe r_2,', ',r_1 \\Pe r_2,'],
  [',r_1 \\Pne r_2,r_1 \\Pe r_2,', ',r_1 \\Pne r_2,'],
  [',r_1 \\Pe r_2,r_1 \\Pne r_2,', ',r_1 \\Pne r_2,'],
  [',\\Ot m,r_1 \\Pe m,m \\Os,', ','],
  [',r_1 \\Pe r_2,r_2 \\Os,', ',r_2 \\Os,'],
  [',r_1 \\Pe r_2,r_1 \\Os,', ',r_1 \\Os,'],
];
for (const [a, b] of pe) {
  process.stdout.write(fingerprint(a).slice(0, 40) + ' => ');
  hop(a, b);
}

// After 62 we have Pe — can we use 39 with something?
console.log('\n=== reverse create Pe ===');
console.log('create Pe?', hop(',', ',\\Ot m,r_1 \\Pe m,m \\Os,'));
console.log('from null0', hop(',\\Ot m,', ',\\Ot m,r_1 \\Pe m,m \\Os,'));
