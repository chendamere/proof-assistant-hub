import { ensure, just, stepsFor } from "./ch20-lab";

const A = ensure(stepsFor(164, "flat")[12]!);
const B = ensure(stepsFor(164, "flat")[13]!);
const chain = [
  A,
  // drop i Ps
  ensure(",i \\Oc i_0,i_0 \\nPu,j\\Oc j_0,j\\Ps j_0,j_0 \\Pu,i_0 \\Os,j_0 \\Os,"),
  // move i_0 nPu past j Oc
  ensure(",i \\Oc i_0,j\\Oc j_0,i_0 \\nPu,j\\Ps j_0,j_0 \\Pu,i_0 \\Os,j_0 \\Os,"),
  // past j Ps
  ensure(",i \\Oc i_0,j\\Oc j_0,j\\Ps j_0,i_0 \\nPu,j_0 \\Pu,i_0 \\Os,j_0 \\Os,"),
  // past j_0 Pu
  ensure(",i \\Oc i_0,j\\Oc j_0,j\\Ps j_0,j_0 \\Pu,i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  B,
];
for (let i = 0; i < chain.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(164, chain[i]!, chain[i + 1]!));
}
