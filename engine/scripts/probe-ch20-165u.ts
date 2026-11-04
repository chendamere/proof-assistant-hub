import { ensure, just, stepsFor } from "./ch20-lab";

const A = ensure(stepsFor(165, "flat")[33]!);
const B = ensure(stepsFor(165, "flat")[34]!);

// Duplicate adjacent to existing then rearrange
const chain = [
  A,
  // dup i_1 Ps next to itself
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // move copies after Rc
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\Ps i_0,j_1 \\Ps j_0,i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  B,
];
for (let i = 0; i < chain.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, chain[i]!, chain[i + 1]!));
}

// Top-level tiny: just duplicate one Ps
const tA = ensure(",i_1 \\Ps i_0,");
const tB = ensure(",i_1 \\Ps i_0,i_1 \\Ps i_0,");
console.log("tiny dup", just(165, tA, tB));
const t2 = ensure(",i_1 \\Ps i_0,Rc(i_0; j_0),i_0 \\nPu,");
const t2b = ensure(",i_1 \\Ps i_0,Rc(i_0; j_0),i_1 \\Ps i_0,i_0 \\nPu,");
console.log("dup after rc", just(165, t2, t2b));
