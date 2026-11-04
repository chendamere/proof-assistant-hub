import { ensure, just } from "./ch20-lab";
import {
  matchesNestedNull53,
  matchesCreateCopyThroughOr,
  matchesDerivedBbTransition,
} from "../src/inferenceRules/caseFocus";

const m0 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m2 = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const A = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,i_0 \\Pu,i_0 \\nPu,}{,i_0 \\nPu,j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const B = ensure(
  ",\\Bb{i \\Ps j}{,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pu}{,\\Or,}{ j_0 \\Pu,},i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);

console.log("n53 m0->m2", matchesNestedNull53(m0, m2));
console.log("just m0->m2", just(162, m0, m2));
console.log("A->m0", just(162, A, m0));
console.log("m2->B", just(162, m2, B));
console.log("A->B der", matchesDerivedBbTransition(A, B));
console.log("A->B just", just(162, A, B));
