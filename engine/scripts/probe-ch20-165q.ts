import { ensure, just, stepsFor } from "./ch20-lab";

const A = ensure(stepsFor(165, "flat")[23]!);
const B = ensure(stepsFor(165, "flat")[24]!);

const chain = [
  A,
  // move i Ps i_1 past j On
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,i \\Ps i_1,j_1 \\On,j \\Ps j_1,i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // past j_1 On
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Ps i_1,j \\Ps j_1,i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // move j Ps past i Oc? or move both Ps past Oc block - first j Ps past i Oc
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Ps i_1,i \\Oc i_0,j \\Ps j_1,i \\Ps i_0,j \\Oc j_0,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
];
console.log("partial");
for (let i = 0; i < chain.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, chain[i]!, chain[i + 1]!));
}

// From state with Ons then Ps then Oc:
// ...,On,On,On,On, i Ps i_1, j Ps j_1, i Oc, i Ps i_0, j Oc, j Ps j_0,...
// Want: ...,Onx4, i Oc, j Oc, i Ps i_1, i Ps i_0, j Ps j_1, j Ps j_0,...
const mid = ensure(
  ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Ps i_1,j \\Ps j_1,i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
);
console.log("A->mid via chain[2]?", just(165, A, mid));
console.log("chain2==mid", chain[2] === mid);

// Bubble Ps after Oc/j Oc using independent reorder of Ps past Oc when no shared? i Ps i_1 shares i with i Oc i_0
const bubble = [
  mid,
  // drop/move: i Ps i_1 past i Oc - needs swap with shared i
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,i \\Ps i_1,j \\Ps j_1,i \\Ps i_0,j \\Oc j_0,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,i \\Ps i_1,i \\Ps i_0,j \\Ps j_1,j \\Oc j_0,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,i \\Ps i_1,i \\Ps i_0,j \\Oc j_0,j \\Ps j_1,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,i \\Ps i_0,j \\Ps j_1,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  B,
];
console.log("===bubble===");
for (let i = 0; i < bubble.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, bubble[i]!, bubble[i + 1]!));
}
