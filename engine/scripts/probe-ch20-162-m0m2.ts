import { ensure, just, fingerprint } from "./ch20-lab";
import {
  matchesDerivedBbTransition,
  matchesOuterNpuDropFromArm,
  matchesNestedNullFocus,
  matchesCommonArmFactor,
} from "../src/inferenceRules/caseFocus";

const m0 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m2 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);

// Via: pull nPu out of false only? Or via sandwich then drop?
const candidates = [
  // move nPu out of false arm to beside Bb
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // nPu after Bb
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // nPu before nested Bb
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
];

function check(label: string, L: string, R: string) {
  const a = ensure(L);
  const b = ensure(R);
  console.log(label, {
    j: just(162, a, b),
    der: matchesDerivedBbTransition(a, b),
    npuDrop: matchesOuterNpuDropFromArm(a, b),
    nested: matchesNestedNullFocus(a, b),
    caf: matchesCommonArmFactor(a, b),
    fp: fingerprint(a) === fingerprint(b),
  });
}

check("m0->m2", m0, m2);
for (let i = 0; i < candidates.length; i++) {
  const c = ensure(candidates[i]!);
  check(`m0->c${i}`, m0, c);
  check(`c${i}->m2`, c, m2);
}
