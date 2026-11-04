import { just, fingerprint } from './ch24-lab';

const A7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const B7 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const U = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),';
const Uord = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\nPs j,j_0 \\Os,Del(j),';
const Add = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';
const Add2 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\nPs j,k \\nPs j,j_0 \\Os,Del(j),';
// Rule 74 REPLACES j_0 nPs with k nPs - so Add from Uord loses j_0 nPs
const Repl = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';

console.log('U->Uord', just(17, U, Uord));
console.log('Uord->Repl', just(17, Uord, Repl));
console.log('Repl->B7', just(17, Repl, B7)); // B7 still has j_0 nPs - need to keep one!

// So: keep duplex, reorder one pair for 74, apply 74 to replace ONE
const DupOrd = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\nPs j,j_0 \\Os,Del(j),';
const After74 = ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),';
console.log('A7->DupOrd', just(17, A7, DupOrd));
console.log('DupOrd->After74', just(17, DupOrd, After74));
console.log('After74->B7', just(17, After74, B7));

// Full path A7 -> undup? No keep duplex
console.log('\nfull7:');
const p7 = [A7, DupOrd, After74, B7];
for (let i = 0; i < p7.length - 1; i++) console.log(i, just(17, p7[i]!, p7[i + 1]!) ?? 'FAIL');

// hop13: drop j_0 On — create-next-prev needs On+Op. 
// continuity 322: j Oc k, k On <=> sim, j Pn k — reverse drops On when converting to Pn?
// We have j Oc j_0, j Ps j_0, j_0 On — copy-identical related?
const A13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
const B13 = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,';
// Via: add j_0 Op then cancel On+Op? Or release Os absorbs On?
const M13a = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,j_0 \\Op,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('\n13 create Op', just(17, A13, M13a), just(17, M13a, B13));
// copy-identical: j Oc j_0, j_0 On => j On? 
const M13b = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j \\On,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,';
console.log('13 copy on', just(17, A13, M13b));
// Swap On past then cancel with create using existing? 
// Look at continuity-322 reverse with Del present
console.log('13 to Pn form', just(17, A13, ',k \\nPs j,j \\Pn j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,'));
console.log('13 drop via 322?', just(17, ',k \\nPs j,j \\Oc j_0,j_0 \\On,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,', B13));

// Reorder On next to Os then? 
const M13c = ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\On,j_0 \\Os,';
console.log('13 move On to Os', just(17, A13, M13c), just(17, M13c, B13));

// hop17: k Ps j_0 + j Ps j_0 => k Ps j (substitution dual of 74 for Ps)
// Search: i Ps j, k Ps j => ? or i Ps j, j Ps k
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  if (r.leftSide.includes('\\Ps') && r.rightSide.includes('\\Ps') && 
      (r.leftSide.match(/\\Ps/g)||[]).length >= 2 &&
      r.id.includes('identical') && r.leftSide.length < 60) {
    console.log(r.id, r.leftSide, '=>', r.rightSide);
  }
}
