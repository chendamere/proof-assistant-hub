import { ensure, just, stepsFor } from "./ch20-lab";

const A = ensure(stepsFor(165, "flat")[40]!);
const B = ensure(stepsFor(165, "flat")[41]!);

// After undup to single i_1 Ps i_0, j_1 Ps j_0 before Rc:
const s = ensure(
  ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
);

// Move i_1 Ps next to i Oc i_0 for transfer? Or use 73 with Oc present
const c = [
  A,
  // rc-51 pull copies forward
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,i_1 \\Ps i_0,j_1 \\Ps j_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,i_1 \\Ps i_0,j_1 \\Ps j_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  s,
  // move i_1 Ps i_0 left next to i Oc i_0  
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,i_1 \\Ps i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
  // 73: i_1 Ps i_0 -> i Ps i_0 beside Oc
  ensure(
    ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,i \\Ps i_0,j \\Oc j_0,i \\Ps i_1,j \\Ps j_1,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
  ),
];
for (let i = 0; i < c.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(165, c[i]!, c[i + 1]!));
}
console.log(
  "tiny73",
  just(165, ensure(",i \\Oc i_0,i_1 \\Ps i_0,"), ensure(",i \\Oc i_0,i \\Ps i_0,"))
);
