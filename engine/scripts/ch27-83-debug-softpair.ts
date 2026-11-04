import { just, fingerprint as fp } from './ch27-lab';

const tests: [string, string, string][] = [
  [
    'Ps-Is with trailing own nPc',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,',
  ],
  [
    'Ps-Is with trailing OTHER nPc',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_2 \\nPc r_20,',
    ',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_2 \\nPc r_20,',
  ],
  [
    'is-npc with leading Ps',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',i_1 \\Ps i_2,i_1 \\nPc r_20,IsCpo(i_1;r_20),',
  ],
  [
    'Is-Ps with trailing nPc (reverse)',
    ',IsCpo(i_1;r_20),i_1 \\Ps i_2,i_1 \\nPc r_20,',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
  ],
  [
    'nPc left of Is then swap with Ps behind',
    ',i_1 \\Ps i_2,i_1 \\nPc r_20,IsCpo(i_1;r_20),',
    ',i_1 \\nPc r_20,i_1 \\Ps i_2,IsCpo(i_1;r_20),',
  ],
  [
    'triple: Ps Is nPc -> Ps nPc Is',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',i_1 \\Ps i_2,i_1 \\nPc r_20,IsCpo(i_1;r_20),',
  ],
  [
    'triple: Ps Is nPc -> Is nPc Ps (soft unit?)',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_20),i_1 \\nPc r_20,i_1 \\Ps i_2,',
  ],
  [
    'job3 stuck exact fragment',
    ',i_1 \\Ps i_2,IsCpo(i_1;r_20),i_1 \\nPc r_20,',
    ',IsCpo(i_1;r_20),i_1 \\nPc r_20,i_1 \\Ps i_2,',
  ],
];

for (const [name, a, b] of tests) {
  console.log(name, just(83, fp(a), fp(b)));
}
