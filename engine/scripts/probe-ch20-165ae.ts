import { ensure, just } from "./ch20-lab";

console.log(
  "drop pair",
  just(
    165,
    ensure(",i_1 \\Ps i_0,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,"),
    ensure(",Rc(i_1; j_1),Rc(i_0; j_0),i_1 \\nPu,")
  )
);
console.log(
  "cid",
  just(165, ensure(",i \\Oc i_0,i \\Ps i_0,"), ensure(",i \\Oc i_0,"))
);
console.log(
  "73rev",
  just(165, ensure(",i_1 \\Ps i_0,"), ensure(",i \\Ps i_0,"))
);
console.log(
  "73fwd",
  just(165, ensure(",i \\Ps i_0,"), ensure(",i_1 \\Ps i_0,"))
);
