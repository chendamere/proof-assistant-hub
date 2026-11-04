import { just, fingerprint, stepsFor } from './ch24-lab';

const s = stepsFor(22, 'flat');

// hop2 path
const A2 = s[2]!;
const M2a = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\Ps n,Del(j),},';
const M2b = ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},'; // = B2
const B2 = s[3]!;
console.log('hop2', just(22, A2, M2a), just(22, M2a, B2));

// hop3: duplicate m Ps n in each arm
const A3 = B2;
const B3 = s[4]!;
const mids3 = [
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),m \\Ps n,}{,m \\nPs j,m \\Ps n,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),m \\Ps n,},',
];
console.log('\nhop3 direct', just(22, A3, B3));
for (const M of mids3) {
  console.log('3', just(22, A3, M), just(22, M, B3), fingerprint(M));
}

// hop4: drop m Ps j / m nPs j from arms
const A4 = B3;
const B4 = s[5]!;
const mids4 = [
  ',\\Bb{m \\Ps j}{,m \\Ps n,Del(j),m \\Ps n,}{,m \\nPs j,m \\Ps n,Del(j),m \\Ps n,},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),m \\Ps n,}{,m \\Ps n,Del(j),m \\Ps n,},',
];
console.log('\nhop4 direct', just(22, A4, B4));
for (const M of mids4) {
  console.log('4', just(22, A4, M), just(22, M, B4), fingerprint(M));
}

// Full path check
const full = [
  s[0]!,
  s[1]!,
  s[2]!,
  M2a,
  B2,
  mids3[0]!,
  B3,
  mids4[0]!,
  B4,
  s[6]!,
  s[7]!,
];
console.log('\nfull:');
for (let i = 0; i < full.length - 1; i++) {
  console.log(i, just(22, full[i]!, full[i + 1]!) ?? 'FAIL');
}
