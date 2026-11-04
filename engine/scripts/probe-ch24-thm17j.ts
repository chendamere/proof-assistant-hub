import { just, fingerprint } from './ch24-lab';

// hop13 bubble On to Os then release-next
const A13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
const B13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,';
const p13 = [
  A13,
  ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),j_0 \\On,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\On,j_0 \\Os,',
  B13, // release-next
];
console.log('hop13:');
for (let i = 0; i < p13.length - 1; i++) {
  console.log(i, just(17, p13[i]!, p13[i + 1]!) ?? 'FAIL', fingerprint(p13[i + 1]!));
}

// hop17: Q almost worked - step0 failed (can't add both Ps orientations at once)
// Use copy-identical? A has j Ps j_0. copy-identical with Oc gives j_0 Ps j?
const A17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,';
const B17 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,';
console.log('\nA17->both', just(17, A17, ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,'));
console.log('sym only', just(17, A17, ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,'));

// Path P ended at having k Ps j_0, k Ps j without j Ps - then copy-identical restored j Ps
// Continue P to drop k Ps j_0
const P4 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,';
console.log('P4->B17', just(17, P4, B17));
// undup? not same. Need different rule to drop k Ps j_0
// Via reverse 73? 
const P5 = ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,'; // B17
// From P4, use reverse of something

// Full P + drop:
const Pall = [
  A17,
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,', // copy-identical
  B17,
];
console.log('\nPall:');
for (let i = 0; i < Pall.length - 1; i++) {
  console.log(i, just(17, Pall[i]!, Pall[i + 1]!) ?? 'FAIL');
}

// How to drop k Ps j_0 from P4 given j Ps j_0 and k Ps j?
// Maybe: flip j Ps to j_0 Ps, then reverse 73: k Ps j_0, k Ps j, j_0 Ps j => ...
// Reverse 73: from i Ps j, i Ps m get i Ps j, j Ps m? 
console.log('rev73?', just(17, P4, ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,'));
console.log('drop via identical?', just(17, P4, B17));

// Search drop Ps rules
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  const d = (r.rightSide.match(/\\Ps/g)||[]).length - (r.leftSide.match(/\\Ps/g)||[]).length;
  if (d < 0 && /\\Ps/.test(r.leftSide) && r.leftSide.length < 70 && r.id.includes('identical')) {
    console.log(r.id, d, r.leftSide, '=>', r.rightSide);
  }
}
