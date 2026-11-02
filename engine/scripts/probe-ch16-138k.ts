import { runPath } from './probe-ch16-138-lib';

const L = (...a: string[]) => a.join(',');
const bb = (c: string, t: string, f: string) => String.raw`\Bb{${c}}{,${t},}{,${f},}`;
const C1 = String.raw`\Tc c_1`, C2 = String.raw`\Tc c_2`;
const PB = String.raw`i \Pb j`;
const OD = String.raw`t \Od n`, OT = String.raw`\Ot n`, NNU = String.raw`n \nPu`, NU = String.raw`n \Pu`, NOS = String.raw`n \Os`;
const Z = bb(String.raw`n \Pu`, L(NOS, C1), L(NOS, C2));
const TOP = (T: string, F: string) => String.raw`,${PB},\Bb{t \Pu}{,${T},}{,${F},},`;
const IN = (a: string, b: string) => bb(String.raw`i \Ps t`, a, b);

// F34 : s34 -> s35  collapse Bb{n Pu} leaf by leaf
runPath('f34', [
  TOP(L(OD, NNU, Z), IN(L(OT, NU, Z), L(OD, NNU, Z))),
  TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, Z), L(OD, NNU, Z))),
  TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, Z))),
  TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, NOS, C2))),
]);

// F35 : s35 -> s36  drop n nPu / n Pu (reverse id-not-null / temp-null)
runPath('f35', [
  TOP(L(OD, NNU, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, NOS, C2))),
  TOP(L(OD, NOS, C2), IN(L(OT, NU, NOS, C1), L(OD, NNU, NOS, C2))),
  TOP(L(OD, NOS, C2), IN(L(OT, NOS, C1), L(OD, NNU, NOS, C2))),
  TOP(L(OD, NOS, C2), IN(L(OT, NOS, C1), L(OD, NOS, C2))),
]);

// F36 : s36 -> s37  drop create/release sandwiches
runPath('f36', [
  TOP(L(OD, NOS, C2), IN(L(OT, NOS, C1), L(OD, NOS, C2))),
  TOP(C2, IN(L(OT, NOS, C1), L(OD, NOS, C2))),
  TOP(C2, IN(C1, L(OD, NOS, C2))),
  TOP(C2, IN(C1, C2)),
]);
