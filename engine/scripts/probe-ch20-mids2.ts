import { ensure, just, stepsFor } from "./ch20-lab";

// 163 hop7: drop i Ps i_0 (create-id reverse) while keeping order of others
const A163 = ensure(
  ",\\Bb{i \\Pu}{,i \\Oc i_0,i \\Ps i_0,i_0 \\Pu,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const B163 = ensure(
  ",\\Bb{i \\Pu}{,i \\Oc i_0,j \\Oc j_0,i_0 \\Pu,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},"
);
const m163 = [
  // drop Ps first
  ",\\Bb{i \\Pu}{,i \\Oc i_0,i_0 \\Pu,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  // reorder then drop
  ",\\Bb{i \\Pu}{,i \\Oc i_0,j \\Oc j_0,i \\Ps i_0,i_0 \\Pu,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
  ",\\Bb{i \\Pu}{,i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,i_0 \\Pu,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,}{,i \\Pnm j,},",
];
console.log("===163===");
for (let i = 0; i < m163.length; i++) {
  const m = ensure(m163[i]!);
  console.log(`A->m${i}`, just(163, A163, m));
  console.log(`m${i}->B`, just(163, m, B163));
}

// 164 hop3: insert Ps on both creates
const A164 = ensure(",i \\nPu,j \\Pu,i \\Oc i_0,j\\Oc j_0,i_0 \\Os,j_0 \\Os,");
const B164 = ensure(
  ",i \\nPu,j \\Pu,i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,"
);
const m164 = [
  ",i \\nPu,j \\Pu,i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,i_0 \\Os,j_0 \\Os,",
  ",i \\nPu,j \\Pu,i \\Oc i_0,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,",
  ",i \\nPu,j \\Pu,i \\Oc i_0,i \\Ps i_0,j\\Oc j_0,j\\Ps j_0,i_0 \\Os,j_0 \\Os,",
];
console.log("===164===");
for (let i = 0; i < m164.length; i++) {
  const m = ensure(m164[i]!);
  console.log(`A->m${i}`, just(164, A164, m));
  console.log(`m${i}->B`, just(164, m, B164));
}

// 165 hop3: add Rc(i_1;j_1) and reorder Os
const A165 = ensure(
  ",i \\nPu,j \\nPu,i \\Oc i_1,i_1 \\Os,j \\Oc j_1,j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"
);
const B165 = ensure(
  ",i \\nPu,j \\nPu,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"
);
const m165 = [
  // swap releases past j Oc
  ",i \\nPu,j \\nPu,i \\Oc i_1,j \\Oc j_1,i_1 \\Os,j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,",
  // add Rc after reorder
  ",i \\nPu,j \\nPu,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,",
  // add Rc with Os still interleaved
  ",i \\nPu,j \\nPu,i \\Oc i_1,i_1 \\Os,j \\Oc j_1,Rc(i_1; j_1),j_1 \\Os,i \\On,j \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,",
];
console.log("===165===");
for (let i = 0; i < m165.length; i++) {
  const m = ensure(m165[i]!);
  console.log(`A->m${i}`, just(165, A165, m));
  console.log(`m${i}->B`, just(165, m, B165));
}
