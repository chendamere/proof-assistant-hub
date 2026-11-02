import { all, pos135, j, jAll, ensure } from './probe-ch16-135-lib';

console.log('prior rules:', all.filter((r) => r.pos < pos135).length);
console.log(
  'rules in subnode chapter < 135:',
  all
    .filter((r) => r.pos >= 15 * 100000 && r.pos < pos135)
    .map((r) => r.id)
    .join(' ')
);
for (const r of all.filter((r) => r.pos >= pos135 && r.pos <= pos135 + 1)) console.log(r.id, r.leftSide, '<=>', r.rightSide);

const fails: [string, string, string][] = [
  [
    's0',
    ',i \\Pb j,\\Bb{i \\Pb t}{,\\Tc c_1,}{,\\Tc c_2,},',
    ',i \\Ps j,\\Bb{i \\Pu}{,i \\Od n,}{,i \\Ob m,\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,},m \\Os,},\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,},',
  ],
];
for (const [n, a, b] of fails) console.log(n, jAll(a, b));
