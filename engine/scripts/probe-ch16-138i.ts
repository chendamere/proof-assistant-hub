import { runPath } from './probe-ch16-138-lib';

const L = (...a: string[]) => a.join(',');
const bb = (c: string, t: string, f: string) => String.raw`\Bb{${c}}{,${t},}{,${f},}`;
const C1 = String.raw`\Tc c_1`, C2 = String.raw`\Tc c_2`;
const NI = String.raw`i \nPu`, TU = String.raw`t \Pu`, INPST = String.raw`i \nPs t`, TNPSI = String.raw`t \nPs i`;
const bbI = bb(String.raw`i \Ps t`, C1, C2);
const bbT = bb(String.raw`t \Ps i`, C1, C2);
const PB = String.raw`i \Pb j`;
const TOP = (T: string, F: string, pre = PB) => String.raw`,${pre},\Bb{t \Pu}{,${T},}{,${F},},`;

// F46 : s46 -> s47
runPath('f46', [
  TOP(L(NI, TU, INPST, C2), L(NI, bbT)),
  TOP(L(NI, TU, INPST, C2), L(NI, bbI)),
  TOP(L(TU, NI, INPST, C2), L(NI, bbI)),
  TOP(L(TU, NI, INPST, bbI), L(NI, bbI)),
  TOP(L(TU, NI, TNPSI, bbI), L(NI, bbI)),
  TOP(L(TU, NI, bbI), L(NI, bbI)),
  TOP(L(NI, bbI), L(NI, bbI)),
  String.raw`,${PB},${NI},\Bb{t \Pu}{,${bbI},}{,${bbI},},`,
  String.raw`,${PB},\Bb{t \Pu}{,${bbI},}{,${bbI},},`,
]);
