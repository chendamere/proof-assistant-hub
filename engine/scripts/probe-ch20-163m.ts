import { ensure, just } from "./ch20-lab";

const A = ensure(
  ",\\Bb{i \\Pu}{,i \\Pu,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const B = ensure(
  ",\\Bb{i \\Pu}{,i \\Oc i_0,i \\Ps i_0,i \\Pu,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);

const mids = [
  // move i Pu after Oc
  ",\\Bb{i \\Pu}{,i \\Oc i_0,i \\Pu,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // Ps after Oc before Pu
  ",\\Bb{i \\Pu}{,i \\Oc i_0,i \\Ps i_0,i \\Pu,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // swap i Pu with Oc only
  ",\\Bb{i \\Pu}{,i \\Oc i_0,j \\Oc j_0,i \\Pu,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // insert Ps with Pu first still
  ",\\Bb{i \\Pu}{,i \\Pu,i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
];

for (let i = 0; i < mids.length; i++) {
  const m = ensure(mids[i]!);
  console.log(`A->m${i}`, just(163, A, m));
  console.log(`m${i}->B`, just(163, m, B));
}

// 164
const A164 = ensure(",i \\nPu,j \\Pu,");
const B164 = ensure(",i \\nPu,j \\Pu,i \\Oc i_0,i_0 \\Os,j\\Oc j_0,j_0 \\Os,");
const m164 = [
  ",i \\nPu,j \\Pu,i \\Oc i_0,i_0 \\Os,",
  ",i \\nPu,j \\Pu,j \\Oc j_0,j_0 \\Os,",
  ",i \\nPu,j \\Pu,i \\Oc i_0,j \\Oc j_0,i_0 \\Os,j_0 \\Os,",
];
console.log("===164===");
console.log("A->B", just(164, A164, B164));
for (let i = 0; i < m164.length; i++) {
  const m = ensure(m164[i]!);
  console.log(`A->m${i}`, just(164, A164, m));
  console.log(`m${i}->B`, just(164, m, B164));
}

// 165
const A165 = ensure(
  ",i \\nPu,j \\nPu,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"
);
const B165 = ensure(
  ",i \\nPu,j \\nPu,i \\Oc i_1,i_1 \\Os,j \\Oc j_1,j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"
);
const m165 = [
  ",i \\nPu,j \\nPu,i \\Oc i_1,i_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,",
  ",i \\nPu,j \\nPu,i \\On,j \\On,i \\Oc i_1,i_1 \\Os,j \\Oc j_1,j_1 \\Os,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,",
  ",i \\nPu,j \\nPu,i \\Oc i_1,i_1 \\Os,j \\Oc j_1,j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,",
];
console.log("===165===");
console.log("A->B", just(165, A165, B165));
for (let i = 0; i < m165.length; i++) {
  const m = ensure(m165[i]!);
  console.log(`A->m${i}`, just(165, A165, m));
  console.log(`m${i}->B`, just(165, m, B165));
}
