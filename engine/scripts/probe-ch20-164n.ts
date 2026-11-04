import { ensure, just } from "./ch20-lab";

const start = ensure(
  ",i \\Oc i_0,j\\Oc j_0,j \\Pu,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"
);
const end = ensure(",j \\Pu,i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,");
const chain = [
  start,
  ensure(",i \\Oc i_0,j \\Pu,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  ensure(",j \\Pu,i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  end,
];
for (let i = 0; i < chain.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(164, chain[i]!, chain[i + 1]!));
}
// alt: j Pu past Rc first then left
const alt = [
  start,
  ensure(",i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),j \\Pu,i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
  ensure(",i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,j \\Pu,i_0 \\Os,j_0 \\Os,"),
  ensure(",j \\Pu,i \\Oc i_0,j\\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,"),
];
console.log("===alt===");
for (let i = 0; i < alt.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(164, alt[i]!, alt[i + 1]!));
}
