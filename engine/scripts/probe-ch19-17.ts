import { just, stepsFor, hypFor, checkPath } from './ch19-lab';

const s = stepsFor(17, 'flat');
const hyp = hypFor(17);
console.log('hyp', hyp);
console.log('n', s.length);
for (let i = 0; i < s.length - 1; i++) {
  console.log(i, just(17, s[i]!, s[i + 1]!, hyp) ?? 'FAIL', just(17, s[i]!, s[i + 1]!) ?? 'nohyp-FAIL');
}

const L = s[0]!;
const R = s[1]!;
const mid = `, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), \\Blb{if(i_0 \\Pe j_0)}{,i_0 \\Os, j_0 \\Os, }{, i_0 \\Os, j_0 \\Os, },`;
console.log('L→mid', just(17, L, mid, hyp), just(17, L, mid));
console.log('mid→R', just(17, mid, R, hyp), just(17, mid, R));
console.log('L→R hyp', just(17, L, R, hyp));

// FAIL@1 Ot bubble
const L1 = s[1]!;
const R1 = s[2]!;
const m1 = L1.replace('\\Ot m, i \\Oc i_0, j \\Oc j_0,', 'i \\Oc i_0, \\Ot m, j \\Oc j_0,');
console.log('Ot step', just(17, L1, m1), just(17, m1, R1));
