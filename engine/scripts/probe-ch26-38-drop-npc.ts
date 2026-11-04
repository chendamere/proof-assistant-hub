import { just, hypFor, stepsFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};

console.log('194 drop to empty', hop(',r_2 \\nPc r_1,', ','));
console.log('194 to nPs', hop(',r_2 \\nPc r_1,', ',r_2 \\nPs r_1,'));
console.log('194 keep add nPs', hop(',r_2 \\nPc r_1,', ',r_2 \\nPc r_1,r_2 \\nPs r_1,'));
console.log('drop with nPs present', hop(',r_2 \\nPc r_1,r_2 \\nPs r_1,', ',r_2 \\nPs r_1,'));
console.log('drop with Pc opp', hop(',r_2 \\nPc r_1,r_2 \\Pc r_1,', ',\\Or,'));
console.log('108rev', hop(',r_2 \\Pc r_20,r_2 \\nPc r_1,', ',r_2 \\Pc r_20,r_20 \\nPc r_1,'));
console.log('108rev then drop?', hop(',r_2 \\Pc r_20,r_20 \\nPc r_1,', ',r_2 \\Pc r_20,'));

// Full L from fail 58
const steps = stepsFor(38, 'then');
// find current fail 58 - may have shifted; search
for (let i = 0; i + 1 < steps.length; i++) {
  const j = hop(steps[i]!, steps[i + 1]!);
  if (!j) {
    const L = steps[i]!, R = steps[i + 1]!;
    if (L.includes('r_2 \\nPc r_1') || L.includes('r_2\\nPc r_1')) {
      console.log('fail', i);
      console.log('L', L);
      console.log('R', R);
      // try 108rev path
      let cur = L;
      const go = (n: string, lab: string) => {
        const jj = hop(cur, n);
        console.log(lab, jj ?? 'FAIL');
        if (jj) cur = n;
        return !!jj;
      };
      // 108rev r2
      {
        const s = L.replace('r_2 \\nPc r_1', 'r_20 \\nPc r_1').replace('r_2\\nPc r_1', 'r_20 \\nPc r_1');
        // careful with ensure
      }
      console.log(
        '108rev r2 in full',
        hop(
          L,
          L.replace(/r_2 \\nPc r_1/, 'r_20 \\nPc r_1'),
        ),
      );
      console.log(
        '108rev r1 duplex in full',
        hop(
          L,
          // replace one r1 nPc r2 with r10 nPc r2
          L.replace(/r_1 \\nPc r_2/, 'r_10 \\nPc r_2'),
        ),
      );
      break;
    }
  }
}
