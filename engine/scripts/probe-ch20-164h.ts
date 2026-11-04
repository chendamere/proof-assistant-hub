import { ensure, just, stepsFor } from "./ch20-lab";

const A = ensure(stepsFor(164, "flat")[5]!);
const B = ensure(stepsFor(164, "flat")[6]!);

const chain = [
  A,
  // move j Pu past i Oc/Ps (independent reorder)
  ensure(",i \\nPu,i \\Oc i_0,i \\Ps i_0,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  // nPu past Oc
  ensure(",i \\Oc i_0,i \\nPu,i \\Ps i_0,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  // nPu past Ps
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j \\Pu,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  // j Pu past j Oc
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j\\Oc j_0,j \\Pu,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"),
  // j Pu past j Ps
  ensure(",i \\Oc i_0,i \\Ps i_0,i \\nPu,j\\Oc j_0,j\\Ps j_0,j \\Pu,i_0 \\Os,j_0 \\Os,"),
  B,
];
for (let i = 0; i < chain.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(164, chain[i]!, chain[i + 1]!));
}

// 165
const A165 = ensure(stepsFor(165, "flat")[6]!);
const B165 = ensure(stepsFor(165, "flat")[7]!);
const c165 = [
  A165,
  // move i nPu after i Oc (share i - need swap rule)
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\nPu,j \\Oc j_1,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // move j nPu after j Oc
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\Oc j_1,j \\nPu,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  B165,
];
console.log("===165===");
for (let i = 0; i < c165.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, c165[i]!, c165[i + 1]!));
}

// Try: first move both nPu past nothing with independent - move j nPu past i Oc? 
const alt165 = [
  A165,
  // swap adjacent i nPu with ... can't. Move j nPu past i Oc i_1? j doesn't share with i Oc
  ensure(
    ",i \\nPu,i \\Oc i_1,j \\nPu,j \\Oc j_1,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\nPu,j \\Oc j_1,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i \\nPu,j \\Oc j_1,j \\nPu,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
];
console.log("===165 alt===");
for (let i = 0; i < alt165.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, alt165[i]!, alt165[i + 1]!));
}
console.log("last->B", just(165, alt165[alt165.length - 1]!, B165));
