import { ensure, just, fingerprint } from "./ch20-lab";
import {
  matchesDerivedBbTransition,
  matchesOuterNpuDropFromArm,
} from "../src/inferenceRules/caseFocus";

const A = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,i_0 \\Pu,i_0 \\nPu,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const B = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{ j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);

const mids = [
  // 0: Or first in true arm
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // 1: drop nPu first in false
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,i_0 \\Pu,i_0 \\nPu,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // 2: Or + false with leading comma
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
];

function check(label: string, L: string, R: string) {
  const a = ensure(L);
  const b = ensure(R);
  const j = just(162, a, b);
  const der = matchesDerivedBbTransition(a, b);
  const npuDrop = matchesOuterNpuDropFromArm(a, b);
  const fp = fingerprint(a) === fingerprint(b);
  console.log(label, { j: j ?? null, der, npuDrop, fp });
}

check("A->B", A, B);
for (let i = 0; i < mids.length; i++) {
  const m = ensure(mids[i]!);
  check(`A->m${i}`, A, m);
  check(`m${i}->B`, m, B);
}
const m0 = ensure(mids[0]!);
const m2 = ensure(mids[2]!);
check("m0->m2", m0, m2);
check("m2->B", m2, B);
