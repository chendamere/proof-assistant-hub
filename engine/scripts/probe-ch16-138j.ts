import { runPath } from './probe-ch16-138-lib';

const L = (...a: string[]) => a.join(',');
const bb = (c: string, t: string, f: string) => String.raw`\Bb{${c}}{,${t},}{,${f},}`;
const C1 = String.raw`\Tc c_1`, C2 = String.raw`\Tc c_2`;
const PB = String.raw`i \Pb j`;
const OD = String.raw`t \Od n`, OT = String.raw`\Ot n`, NNU = String.raw`n \nPu`, NU = String.raw`n \Pu`, NOS = String.raw`n \Os`;
const Z = bb(String.raw`n \Pu`, L(NOS, C1), L(NOS, C2));
const ZZ = '';
const TOP = (T: string, F: string, tail = '') => String.raw`,${PB},\Bb{t \Pu}{,${T},}{,${F},},${tail ? tail + ',' : ''}`;
const IN = (a: string, b: string) => bb(String.raw`i \Ps t`, a, b);

// F32 : s32 -> s33 (one site per hop)
runPath('f32', [
  TOP(OD, IN(OT, OD), Z),
  TOP(L(OD, NNU), IN(OT, OD), Z),
  TOP(L(OD, NNU), IN(L(OT, NU), OD), Z),
  TOP(L(OD, NNU), IN(L(OT, NU), L(OD, NNU)), Z),
]);

// F33 : s33 -> s34 (push tail into arms, outer then inner)
runPath('f33', [
  TOP(L(OD, NNU), IN(L(OT, NU), L(OD, NNU)), Z),
  TOP(L(OD, NNU, Z), L(IN(L(OT, NU), L(OD, NNU)), Z)),
  TOP(L(OD, NNU, Z), IN(L(OT, NU, Z), L(OD, NNU)) && L(IN(L(OT, NU, Z), L(OD, NNU, Z)))),
]);
