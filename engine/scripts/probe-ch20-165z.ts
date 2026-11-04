import { ensure, just, stepsFor } from "./ch20-lab";

const A = ensure(stepsFor(165, "flat")[37]!);
const B = ensure(stepsFor(165, "flat")[38]!);
const c = [
  A,
  // swap i_0 nPu left past j_1 Ps
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\Ps i_0,i_0 \\nPu,j_1 \\Ps j_0,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // apply 81
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\Ps i_0,i_1 \\nPu,j_1 \\Ps j_0,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // restore j_1 Ps before nPu
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\Ps i_0,j_1 \\Ps j_0,i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  B,
];
for (let i = 0; i < c.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, c[i]!, c[i + 1]!));
}
