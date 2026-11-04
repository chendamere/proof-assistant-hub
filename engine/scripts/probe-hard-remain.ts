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

// 25 finish reorder after nested push
tryPath(25, '25 reorder arms', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,m \\Ps j,Del(j),}{,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,m \\Ps j,Del(j),}{,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},',
]);

// 25@6 insert m nPs j in deepest false
tryPath(25, '25 insert nPs', [
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,m \\nPs j,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
]);
// alt: duplicate then reorder
tryPath(25, '25 insert nPs via thm', [
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,m \\nPs j,Del(j),m \\Ps j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},',
]);

// 25@8 Or clear
tryPath(25, '25 Or clear', [
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,j \\nPn m,m \\nPs j,Del(j),\\Or,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),\\Or,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,Del(j),\\Or,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},',
]);
console.log('bare drops:');
console.log('nPs', just(25, ',m \\nPs j,j \\nPn m,Del(j),\\Or,', ',j \\nPn m,Del(j),\\Or,'));
console.log('nPn', just(25, ',j \\nPn m,Del(j),\\Or,', ',Del(j),\\Or,'));
console.log('Del', just(25, ',Del(j),\\Or,', ',\\Or,'));
console.log('nPs Or', just(25, ',m \\nPs j,\\Or,', ',\\Or,'));
console.log('nPn Or', just(25, ',j \\nPn m,\\Or,', ',\\Or,'));

// 27@5: factor Del,Or out somehow
console.log('\n27@5 probes');
console.log(
  'r6 in bb',
  just(27, ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,x,},', ',\\Bb{m \\Ps j}{,\\Or,}{,x,},')
);
console.log('bare r6', just(27, ',Del(j),\\Or,', ',\\Or,'));
// Try pull Or-only arm via case focus after emptying?
tryPath(27, '27@5 pull and drop', [
  ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Or,\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
]);

// 28 final alternate
console.log('\n28 final probes');
const p28: [string, string][] = [
  [',i \\Pne j,Del(j),\\Or,', ',Del(j),i \\Pne j,\\Or,'],
  [',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,'],
  [',i \\Pne j,Del(j),\\Or,', ',\\Or,Del(j),i \\Pne j,'],
  [',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,', ',i \\Pne j,i \\Pne j,Del(j),i \\nPne j,'],
  [',i \\Pne j,i \\Pne j,Del(j),i \\nPne j,', ',i \\Pne j,Del(j),i \\nPne j,'],
  [',i \\Pne j,Del(j),i \\nPne j,', ',Del(j),\\Or,'],
  [',i \\Pne j,Del(j),i \\nPne j,', ',i \\Pne j,i \\nPne j,Del(j),'],
  [',i \\Pne j,i \\nPne j,Del(j),', ',\\Or,Del(j),'],
  [',\\Or,Del(j),', ',\\Or,'],
];
for (const [a, b] of p28) console.log(just(28, a, b) ?? 'FAIL', fingerprint(a), '=>', fingerprint(b));

// 32 premise2 start
tryPath(32, '32 p2 header', [
  ',\\In \\Pn i,R(i),Del(j),',
  ',\\In \\Pn i,Del(j),R(i),',
]);
tryPath(32, '32 p2 expand', [
  ',\\In \\Pn i,Del(j),R(i),',
  ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),',
  ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),',
  ',i \\nPu,\\In \\Ps i,Del(j),R(i),', // ?
]);
console.log(
  'p2 expand direct',
  just(32, ',\\In \\Pn i,Del(j),R(i),', ',i \\nPu,\\In \\Ps i,R(i),Del(j),')
);
console.log(
  'p2 expand2',
  just(32, ',\\In \\Pn i,Del(j),R(i),', ',i \\nPu,\\In \\Ps i,Del(j),R(i),')
);
console.log(
  'rev next35',
  just(32, ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),', ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),')
);
console.log(
  'drop On',
  just(32, ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),', ',i \\nPu,\\In \\Ps i,Del(j),R(i),')
);
console.log(
  'reorder R',
  just(32, ',i \\nPu,\\In \\Ps i,Del(j),R(i),', ',i \\nPu,\\In \\Ps i,R(i),Del(j),')
);
