import { just, fingerprint, ensure } from './ch24-lab.ts';
import { matchesAbsorbIntoOr } from '../src/inferenceRules/caseFocus';

const cases: [number, string, string, string][] = [
  [28, '28 final', ',i \\Pne j,Del(j),\\Or,', ',\\Or,'],
  [
    27,
    '27@5',
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,\\Or,}{,Del(j),m \\nPs j,},},',
  ],
  [
    27,
    '27@5 step Del Or',
    ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ],
  [
    25,
    '25@8',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},',
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},',
  ],
  [25, '25 bare Del Or in arm', ',\\Bb{x}{,Del(j),\\Or,}{,},', ',\\Bb{x}{,\\Or,}{,},'],
];

for (const [thm, label, a, b] of cases) {
  console.log(
    label,
    'helper=',
    matchesAbsorbIntoOr(ensure(a), ensure(b)),
    'just=',
    just(thm, a, b)
  );
}
