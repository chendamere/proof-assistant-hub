import { ensure, fingerprint, stepsFor } from './ch20-lab';
import { matchesNpuIntoPuBbArms } from '../src/inferenceRules/caseFocus';

const s = stepsFor(162, 'flat');
const A = ensure(s[5]!);
const B = ensure(s[6]!);
console.log('A', fingerprint(A));
console.log('B', fingerprint(B));
console.log('npu', matchesNpuIntoPuBbArms(A, B));

// Synthetic minimal
const synA = ensure(
  `,\\Bb{i \\Ps j}{,\\Bb{i_0 \\Pu}{,i_0 \\Pu,}{,j_0 \\Pu,},i_0 \\nPu,i_0 \\Os,}{,i \\Pnm j,},`
);
const synB = ensure(
  `,\\Bb{i \\Ps j}{,\\Bb{i_0 \\Pu}{,i_0 \\Pu,i_0 \\nPu,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,}{,i \\Pnm j,},`
);
console.log('syn npu', matchesNpuIntoPuBbArms(synA, synB));
console.log('synA', fingerprint(synA));
console.log('synB', fingerprint(synB));
