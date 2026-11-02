import {
  matchesCommonArmFactor,
  matchesBbBinaryCaseProduct,
  matchesNestedCreateIdFocus,
  matchesSubnodeCollapseWithArmFactor,
  matchesCaseFocusOrMerge,
  matchesPeDropBothArmsWithWitness,
  matchesNestedNullFocus,
} from '../src/inferenceRules/caseFocus';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';

function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}

const midOuter = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_1,}{,\\Tc c_2,},}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
const midT = ensure(
  `,\\Bb{i \\Pu}{, i \\Od s_1, }{, i \\Ob t_1, \\Bb{t_1 \\Pc j}{, \\Ot s_1,}{, i \\Od s_1,}, t_1 \\Os,},\\Bb{s_1 \\Pu}{, s_1 \\Os, \\Bb{m \\Pu}{, m \\Od s_2, }{, m \\Ob t_2, \\Bb{t_2 \\Pc n}{, \\Ot s_2,}{, m \\Od s_2,}, t_2 \\Os,}, \\Bb{s_2 \\Pu}{, s_2 \\Os, \\Tc c_1,}{, s_2 \\Os, \\Tc c_2,},}{, s_1 \\Os, \\Bb{m \\Pb n}{,\\Tc c_3,}{,\\Tc c_4,},},`
);
const mid1a = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_1,}{,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);
const mid1aT = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,\\Bb{s_2 \\Pu}{,s_1 \\Os,s_2 \\Os,\\Tc c_1,}{,s_1 \\Os,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);

function dump(label: string, a: string, b: string) {
  console.log(label, {
    commonArm: matchesCommonArmFactor(a, b),
    caseProduct: matchesBbBinaryCaseProduct(a, b),
    createIdFocus: matchesNestedCreateIdFocus(a, b),
    subnodeFold: matchesSubnodeCollapseWithArmFactor(a, b),
    caseFocus: matchesCaseFocusOrMerge(a, b),
    peDrop: matchesPeDropBothArmsWithWitness(a, b),
    nestedNull: matchesNestedNullFocus(a, b),
  });
}

dump('midOuter→midT', midOuter, midT);
dump('mid1a→mid1aT', mid1a, mid1aT);
