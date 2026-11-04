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

// 24: try pull Del out, add, push back; or empty true arm focus differently
{
  const A = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},';
  const B = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},';
  // add false first (works), then try other true-arm shapes
  const Mf = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),m \\Ps j,},';
  // pull Del+Ps out of true, add, push
  const M1 = ',\\Bb{m \\Ps j}{,m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},Del(j),';
  const M2 = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},Del(j),';
  const M3 = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),m \\Ps j,},';
  const M4 = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},';
  tryPath(24, '24 pull-add-push true', [A, Mf, M1, M2, M3, M4]);

  // factor Del out of both then add outside then redistribute
  const F1 = ',\\Bb{m \\Ps j}{,m \\Ps j,}{,j \\Pn m,},Del(j),';
  const F2 = ',\\Bb{m \\Ps j}{,m \\Ps j,}{,j \\Pn m,},Del(j),m \\Ps j,';
  const F3 = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},';
  tryPath(24, '24 factor Del add redistribute', [A, F1, F2, F3]);

  // true arm: reorder to put m Ps j at end first?
  const T1 = ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},';
  const T2 = ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,m \\Ps j,}{,j \\Pn m,Del(j),},';
  const T3 = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},';
  const T4 = B;
  tryPath(24, '24 reorder true then dup', [A, T1, T2, T3, T4]);
}

// 31: find how to get j Ps k
{
  console.log('\n## 31 atom probes');
  const probes: [string, string][] = [
    [',j \\Pn k,', ',j \\Pn k,j \\Ps k,'],
    [',j \\Pn k,Del(j),', ',j \\Pn k,j \\Ps k,Del(j),'],
    [',j \\Pn k,Del(j),', ',j \\Pn k,Del(j),j \\Ps k,'],
    [',j \\Pn k,j \\Oc n,', ',j \\Pn k,j \\Ps k,j \\Oc n,'],
    [',j \\Pn k,Del(j),j \\Ps k,j \\Oc n,', ',j \\Pn k,Del(j),j \\Oc n,'],
    [',j \\Pn k,Del(j),j \\Ps k,k \\Oc n,', ',j \\Pn k,Del(j),k \\Oc n,'],
    [',j \\Pn k,j \\Ps k,', ',j \\Pn k,'],
    [',j \\Ps k,j \\Oc n,', ',j \\Ps k,k \\Oc n,'],
    [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Pn k,j \\Ps k,Del(j),j \\Oc n,'],
    [',j \\Pn k,j \\Ps k,Del(j),j \\Oc n,', ',j \\Pn k,j \\Ps k,Del(j),k \\Oc n,'],
    [',j \\Pn k,j \\Ps k,Del(j),k \\Oc n,', ',j \\Pn k,Del(j),k \\Oc n,'],
    [',j \\Pn k,j \\Ps k,Del(j),k \\Oc n,', ',j \\Pn k,k \\Oc n,Del(j),'],
  ];
  for (const [a, b] of probes) {
    console.log(just(31, a, b), '::', fingerprint(a), '=>', fingerprint(b));
  }
}

// 32 base: introduce/drop Pu
{
  console.log('\n## 32 Pu probes');
  const probes: [string, string][] = [
    [',i \\Pu,', ',i \\Pu,i \\Pu,'],
    [',i \\Pu,Del(j),', ',i \\Pu,i \\Pu,Del(j),'],
    [',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,Del(j),'],
    [',i \\Pu,Del(j),i \\Pu,', ',i \\Pu,Del(j),'],
    [',i \\Pu,R(i),', ',i \\Pu,'],
    [',i \\Pu,', ',i \\Pu,R(i),'],
    [',i \\Pu,Del(j),', ',i \\Pu,R(i),Del(j),'],
    [',i \\Pu,R(i),Del(j),', ',i \\Pu,Del(j),'],
    [',i \\Pu,Del(j),R(i),', ',i \\Pu,Del(j),'],
    [',i \\Pu,Del(j),i \\Pu,R(i),', ',i \\Pu,Del(j),R(i),'],
    [',i \\Pu,i \\Pu,Del(j),R(i),', ',i \\Pu,Del(j),R(i),'],
    [',i \\Pu,Del(j),', ',i \\Pu,Del(j),R(i),'],
  ];
  for (const [a, b] of probes) {
    console.log(just(32, a, b), '::', fingerprint(a), '=>', fingerprint(b));
  }
}

// 28 remaining
{
  // Or collide: after reorder, need mid before Or
  const A =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const B =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  // maybe need j Pnm i, i Pne j -> Or via number-more-less
  console.log('\n## 28 collide probes');
  console.log('bare', just(28, ',j \\Pnm i,i \\Pne j,', ',\\Or,'));
  console.log('bare2', just(28, ',i \\Pne j,j \\Pnm i,', ',\\Or,'));
  console.log('with context', just(28, ',j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,', ',j \\nPu,j \\Pn i,\\Or,'));
  console.log('rev order', just(28, ',j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,', ',j \\nPu,j \\Pn i,\\Or,'));

  // collapse: drop j nPu, j Pn i around Or
  const C1 = ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const C2 = ',\\Bb{j \\Pn i}{,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const C3 = ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 collapse stepwise', [C1, C2, C3]);
  const C1b = ',\\Bb{j \\Pn i}{,j \\nPu,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 collapse drop Pn first', [C1, C1b, C3]);

  // final absorb
  console.log('\n## 28 final probes');
  const finals: [string, string][] = [
    [',i \\Pne j,Del(j),\\Or,', ',Del(j),\\Or,'],
    [',Del(j),\\Or,', ',\\Or,'],
    [',i \\Pne j,\\Or,Del(j),', ',\\Or,Del(j),'],
    [',\\Or,Del(j),', ',\\Or,'],
    [',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,Del(j),'],
    [',i \\Pne j,Del(j),\\Or,', ',\\Or,Del(j),i \\Pne j,'],
  ];
  for (const [a, b] of finals) {
    console.log(just(28, a, b), '::', fingerprint(a), '=>', fingerprint(b));
  }
}

// 32 then reverse hop (step 4)
{
  const A = ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),';
  const B = ',\\In \\Ps i,i \\nPu,i \\On,Del(j),R(i),';
  const M1 = ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),';
  tryPath(32, '32 then reverse InPn->InPs', [A, M1, B]);
  const M2 = ',\\In \\Ps i,i \\On,i \\nPu,Del(j),R(i),';
  tryPath(32, '32 then reverse alt', [A, M2, B]);
}

// 32 then step 21: clear empty Bb
{
  const A = ',\\In \\Ps i,\\Bb{i \\Ps j}{,}{,},i \\nPu,Del(j),R(i),';
  const B = ',i \\nPu,\\In \\Ps i,Del(j),R(i),';
  console.log('\n## 32 then21', just(32, A, B));
  const M1 = ',\\In \\Ps i,i \\nPu,Del(j),R(i),';
  tryPath(32, '32 then21 drop Bb then reorder', [A, M1, B]);
  const M2 = ',i \\nPu,\\In \\Ps i,\\Bb{i \\Ps j}{,}{,},Del(j),R(i),';
  tryPath(32, '32 then21 reorder then drop Bb', [A, M2, B]);
}
