import { ensure, just, stepsFor } from "./ch20-lab";

const pre = ensure(
  ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
);
const B = ensure(stepsFor(165, "flat")[41]!);
const c = [
  pre,
  // j Ps past nothing - move i Ps past j Oc first (i and j Oc - no share)
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,i \\Ps i_1,j \\Oc j_0,j \\Ps j_1,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // i Ps past i Oc
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Ps i_1,i \\Oc i_0,j \\Oc j_0,j \\Ps j_1,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // j Ps past j Oc  
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Ps i_1,i \\Oc i_0,j \\Ps j_1,j \\Oc j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  B,
];
for (let i = 0; i < c.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, c[i]!, c[i + 1]!));
}
