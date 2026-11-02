import {
  matchesCreateCopyThroughOr,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';
import { normalizeSpacing } from '../src/inferenceRules/utils';

function ensure(s: string) {
  let t = normalizeSpacing(s).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}

const L = ensure(',i \\Oc i_1,i \\Oc i_2,i \\Ps i_2,\\Or,i_1 \\Os,i_2 \\Os,');
const m1 = ensure(',i \\Oc i_1,i \\Oc i_2,\\Or,i_1 \\Os,i_2 \\Os,');
const R = ensure(',\\Or,');
const single = ensure(',i \\Oc m,\\Or,m \\Os,');

console.log('single', matchesCreateCopyThroughOr(single, R));
console.log('m1→R', matchesCreateCopyThroughOr(m1, R));
console.log('L→R direct', matchesCreateCopyThroughOr(L, R));
console.log('derived L→R', matchesDerivedBbTransition(L, R));
console.log('derived m1→R', matchesDerivedBbTransition(m1, R));
