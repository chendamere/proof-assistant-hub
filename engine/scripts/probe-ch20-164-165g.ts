import { ensure, just, stepsFor } from "./ch20-lab";

const a164 = ensure(stepsFor(164, "flat")[5]!);
const b164 = ensure(stepsFor(164, "flat")[6]!);

// Goal: move (i nPu) past (i Oc, i Ps), and (j Pu) past (j Oc, j Ps) — interleaved
const chain164 = [
  a164,
  // move i nPu after i Ps (derived reorder?)
  ensure(",i \\Oc i_0,i \\nPu,i \\Ps i_0,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j\\Oc j_0,j \\Pu,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j\\Oc j_0,j\\Ps j_0,j \\Pu,i_0 \\Os,j_0 \\Os,"),
  b164,
];
console.log("===164 chain===");
for (let i = 0; i < chain164.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(164, chain164[i]!, chain164[i + 1]!));
}

// From earlier: A->m1 derived where m1 = i nPu, i Oc, i Ps, j Pu, j Oc, j Ps, Os
const m1 = ensure(",i \\nPu,i \\Oc i_0,i \\Ps i_0,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,");
console.log("A->m1", just(164, a164, m1));
const after = [
  ensure(",i \\Oc i_0,i \\nPu,i \\Ps i_0,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\nPu,i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,j \\Pu,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\nPu,i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,j\\Ps j_0,j \\Pu,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j\\Oc j_0,j\\Ps j_0,j \\Pu,i_0 \\Os,j_0 \\Os,"),
];
for (let i = 0; i < after.length; i++) {
  console.log(`m1->a${i}`, just(164, m1, after[i]!));
  console.log(`a${i}->B`, just(164, after[i]!, b164));
}

const a165 = ensure(stepsFor(165, "flat")[6]!);
const b165 = ensure(stepsFor(165, "flat")[7]!);
console.log("===165===");
console.log("A", a165);
console.log("B", b165);
// Move i nPu after i Oc i_1, and j nPu after j Oc j_1
const chain165 = [
  a165,
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\nPu,j \\Oc j_1,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\Oc j_1,j \\nPu,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  b165,
];
for (let i = 0; i < chain165.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, chain165[i]!, chain165[i + 1]!));
}
