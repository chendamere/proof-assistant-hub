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

// Current TeX 24 path
tryPath(24, '24 current tex', [
  ',\\Bb{m \\Ps j}{,}{,j \\Pn m,},Del(j),',
  ',\\Bb{m \\Ps j}{,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,}{,j \\Pn m,},Del(j),m \\Ps j,',
  ',\\Bb{m \\Ps j}{,}{,j \\Pn m,},Del(j),m \\Ps j,',
]);
