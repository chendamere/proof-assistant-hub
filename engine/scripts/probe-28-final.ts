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

const probes: [string, string][] = [
  [',i \\Pne j,Del(j),\\Or,', ',Del(j),i \\Pne j,\\Or,'],
  [',Del(j),i \\Pne j,\\Or,', ',Del(j),\\Or,'],
  [',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,'],
  [',i \\Pne j,\\Or,', ',\\Or,'],
  [',i \\Pne j,Del(j),\\Or,', ',\\Or,i \\Pne j,Del(j),'],
  [',\\Or,i \\Pne j,Del(j),', ',\\Or,'],
  [',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,Del(j),'],
  [',i \\Pne j,\\Or,Del(j),', ',\\Or,Del(j),'],
  [',\\Or,Del(j),', ',\\Or,'],
  // via nPne collide
  [',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,', ',i \\Pne j,i \\Pne j,Del(j),i \\nPne j,'],
  [',i \\Pne j,i \\Pne j,Del(j),i \\nPne j,', ',i \\Pne j,Del(j),i \\nPne j,'],
  [',i \\Pne j,Del(j),i \\nPne j,', ',Del(j),i \\Pne j,i \\nPne j,'],
  [',Del(j),i \\Pne j,i \\nPne j,', ',Del(j),\\Or,'],
  [',i \\Pne j,Del(j),i \\nPne j,', ',\\Or,Del(j),'],
  [',i \\Pne j,Del(j),i \\nPne j,', ',Del(j),\\Or,'],
];
for (const [a, b] of probes) console.log(just(28, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));

tryPath(28, '28 final via move Pne past Del', [
  ',i \\Pne j,Del(j),\\Or,',
  ',Del(j),i \\Pne j,\\Or,',
  ',Del(j),\\Or,',
  ',\\Or,',
]);

tryPath(28, '28 final via Or Del order', [
  ',i \\Pne j,Del(j),\\Or,',
  ',i \\Pne j,\\Or,Del(j),',
  ',\\Or,Del(j),',
  ',\\Or,',
]);

// 27@5: Del,Or → Or works; need Del next to Or without m Ps j
tryPath(27, '27@5 get Del next to Or', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},', // drop m Ps via identical-5?
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},', // drop Del via r-6
]);
console.log('step2 drop mPs', just(27, ',Del(j),m \\Ps j,\\Or,', ',Del(j),\\Or,'));
console.log('step2b', just(27, ',Del(j),m \\Ps j,\\Or,', ',m \\Ps j,Del(j),\\Or,'));
console.log('r6 in arm', just(27, ',Del(j),\\Or,', ',\\Or,'));

// After drop mPs: Del, Or → Or
tryPath(27, '27@5 complete true arm then false', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,Del(j),j \\Pn m,\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,\\Or,}{,Del(j),m \\nPs j,},},',
]);

// 27 distribute: Del doesn't reorder with m nPs j at top — but equiv-code-dist works for suffix push of each
// Issue was step 0 reorder Del/nPs. Try push Del first then nPs without reorder:
tryPath(27, '27@1 push Del first as suffix', [
  ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},Del(j),m \\nPs j,',
  ',\\Bb{m \\Ps j}{,Del(j),}{,\\Bb{j \\Pn m}{,}{,},Del(j),},m \\nPs j,',
  ',\\Bb{m \\Ps j}{,Del(j),}{,\\Bb{j \\Pn m}{,Del(j),}{,Del(j),},},m \\nPs j,',
  ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),}{,Del(j),},m \\nPs j,},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
]);

// 25 continue from suffix push success - need nested push of trailing from false arm
tryPath(25, '25@4 continue nested', [
  ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},Del(j),m \\Ps j,',
  ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},m \\Ps j,Del(j),',
  ',\\Bb{m \\Ps j}{,m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},m \\Ps j,},Del(j),',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},m \\Ps j,Del(j),},',
  // false arm now: m nPs j, Bb{j Pn m}{,}{,j nPn m,}, m Ps j, Del(j)
  // push m Ps j, Del into nested
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,m \\Ps j,Del(j),}{,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},',
]);
