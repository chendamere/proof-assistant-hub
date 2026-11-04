import { ensure, just, stepsFor } from "./ch20-lab";

const A164 = ensure(stepsFor(164, "flat")[17]!);
const B164 = ensure(stepsFor(164, "flat")[18]!);
const c164 = [
  A164,
  // j_0 Pu -> j Pu
  ensure(",i \\Oc i_0,j\\Oc j_0,j\\Ps j_0,j \\Pu,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  // drop j Ps
  ensure(",i \\Oc i_0,j\\Oc j_0,j \\Pu,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  // move j Pu front
  ensure(",j \\Pu,i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  B164,
];
console.log("===164===");
for (let i = 0; i < c164.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(164, c164[i]!, c164[i + 1]!));
}

const A165 = ensure(stepsFor(165, "flat")[17]!);
const B165 = ensure(stepsFor(165, "flat")[18]!);
// Move i Ps past i On, i_1 On; j Ps past j On, j_1 On via adjacent swaps
const c165 = [
  A165,
  // i Ps past i On
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i \\Ps i_1,i_1 \\On,j \\Ps j_1,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // i Ps past i_1 On
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,i \\Ps i_1,j \\Ps j_1,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // j Ps past j On
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,i \\Ps i_1,j \\On,j \\Ps j_1,j_1 \\On,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // j Ps past j_1 On
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,i \\Ps i_1,j \\On,j_1 \\On,j \\Ps j_1,i \\Oc i_0,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  B165,
];
console.log("===165===");
for (let i = 0; i < c165.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, c165[i]!, c165[i + 1]!));
}
