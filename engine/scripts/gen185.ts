import fs from "fs";
const orig: string[] = JSON.parse(fs.readFileSync("engine/scripts/out/orig185.json", "utf8"));
const J = (xs: string[]) => ", " + xs.join(", ") + ",";
const arm = (xs: string[]) => (xs.length ? J(xs) : ",");
const bb = (t: string[], f: string[]) => `\\Bb{}{${arm(t)}}{${arm(f)}}`;
const bbc = (c: string, t: string[], f: string[]) => `\\Bb{if(${c})}{${arm(t)}}{${arm(f)}}`;
const iOc0 = "i \\Oc i_0", iOc1 = "i \\Oc i_1", jOc0 = "j \\Oc j_0", jOc1 = "j \\Oc j_1";
const Rc0 = "Rc(i_0; j_0)", Rc1 = "Rc(i_1; j_1)", Rc1f = "Rc(j_1; i_1)";
const i0Os = "i_0 \\Os", j0Os = "j_0 \\Os", i1Os = "i_1 \\Os", j1Os = "j_1 \\Os";
const G0 = [iOc0, jOc0, Rc0];
const OS0 = [i0Os, j0Os];
const P: string[] = [];
const push = (xs: string[]) => P.push(J(xs));
const raw = (s: string) => P.push(s);

const BBi = bbc("i_0 \\Pu", [], ["j_0 \\Pu"]);
const BBj = bbc("j_0 \\Pu", [], ["i_0 \\Pu"]);
const I0P = "i_0 \\Pu", J0P = "j_0 \\Pu", J0N = "j_0 \\nPu";
const PE = "i_0 \\Pe j_0", NPE = "i_0 \\nPe j_0";

P.push(", i \\nPnm j,");
push([...G0, I0P, ...OS0]);
push([...G0, BBi, I0P, ...OS0]);
push([...G0, BBj, I0P, ...OS0]);
push([...G0, bb([J0P], [J0N, I0P]), I0P, ...OS0]);
push([...G0, bb([J0P, I0P], [J0N, I0P, I0P]), ...OS0]);
push([...G0, bb([J0P, I0P], [J0N, I0P]), ...OS0]);
push([...G0, bb([I0P, J0P], [J0N, I0P]), ...OS0]);
push([...G0, bb([I0P, PE], [J0N, I0P]), ...OS0]);
push([...G0, bb([I0P, PE], [J0N, J0N, I0P]), ...OS0]);
push([...G0, bb([I0P, PE], [J0N, I0P, J0N]), ...OS0]);
push([...G0, bb([I0P, PE], [J0N, I0P, NPE]), ...OS0]);
// s6 (reorder both arms)
push([...G0, bb([PE, I0P], [NPE, J0N, I0P]), ...OS0]);
// s7 via two arm hops
const ORB = bbc("i_0 \\Pu", [], ["\\Or"]);
push([...G0, bb([PE, ORB], [NPE, J0N, I0P]), ...OS0]);
push([...G0, bb([PE, ORB], [NPE, J0N, BBj]), ...OS0]);
// s7 -> s8 via nested cclb + Or rewrite
const T8a = bbc("i_0 \\Pu", [PE], [PE, "\\Or"]);
const Fs7 = [NPE, J0N, BBj];
push([...G0, bb([T8a], Fs7), ...OS0]);
// then original s8..s12 (strings from the book)
for (let k = 8; k <= 12; k++) raw(orig[k]!);
// s12 -> factor BBi right -> rc-7 cancel
const BBX = bb([PE], [NPE, J0N]);
push([...G0, BBX, BBi, ...OS0]);
push([...G0, BBX, ...OS0]);
// Phase D
const OS4 = [i1Os, j1Os, i0Os, j0Os];
const jP = "j_0 \\Ps j_1";
push([...G0, iOc1, i1Os, BBX, ...OS0]);
push([...G0, iOc1, i1Os, jOc1, j1Os, BBX, ...OS0]);
push([iOc0, iOc1, jOc0, jOc1, Rc0, i1Os, j1Os, BBX, ...OS0]);
push([iOc0, iOc1, jOc0, jOc1, Rc0, Rc1, i1Os, j1Os, BBX, ...OS0]);
push([iOc0, iOc1, jOc0, jOc1, Rc0, Rc1, BBX, ...OS4]);
push([iOc0, iOc1, jOc0, jOc1, jP, Rc0, Rc1, BBX, ...OS4]);
push([iOc0, iOc1, jOc0, jOc1, Rc0, Rc1, jP, BBX, ...OS4]);
const TOP = [iOc0, iOc1, jOc0, jOc1, Rc0, Rc1];
push([...TOP, bb([jP, PE], [jP, NPE, J0N]), ...OS4]);
push([...TOP, bb([jP, PE], [NPE, jP, J0N]), ...OS4]);
push([...TOP, bb([jP, PE], [NPE, jP, "j_1 \\nPu"]), ...OS4]);
push([...TOP, bb([jP, PE], [jP, NPE, "j_1 \\nPu"]), ...OS4]);
const BBy = bb([PE], [NPE, "j_1 \\nPu"]);
push([...TOP, jP, BBy, ...OS4]);
push([iOc0, iOc1, jOc0, jOc1, jP, Rc0, Rc1, BBy, ...OS4]);
push([...TOP, BBy, ...OS4]);
push([iOc0, iOc1, jOc0, jOc1, Rc0, Rc1f, BBy, ...OS4]);
const G1 = [jOc1, iOc1, Rc1f];
push([...G0, ...G1, BBy, i0Os, j0Os, j1Os, i1Os]);
push([bb([...G0, ...G1, PE], [...G0, ...G1, NPE, "j_1 \\nPu"]), i0Os, j0Os, j1Os, i1Os]);
const TAIL = [i0Os, j0Os, j1Os, i1Os];
const TT = [...G0, ...G1, PE, ...TAIL];
const FF = [...G0, ...G1, NPE, "j_1 \\nPu", ...TAIL];
push([bb(TT, FF)]);
const T2 = [...G0, ...G1, j1Os, i1Os, PE, i0Os, j0Os];
push([bb(T2, FF)]);
const T3 = [...G0, PE, i0Os, j0Os];
push([bb(T3, FF)]);
push([bb(["i \\Pne j"], FF)]);
const F2 = [...G0, NPE, i0Os, j0Os, ...G1, "j_1 \\nPu", j1Os, i1Os];
push([bb(["i \\Pne j"], F2)]);
const F3 = ["i \\nPne j", ...G1, "j_1 \\nPu", j1Os, i1Os];
push([bb(["i \\Pne j"], F3)]);
push([bb(["i \\Pne j"], ["i \\nPne j", "j \\Pnm i"])]);
push([bbc("i \\Pne j", [], ["j \\Pnm i"])]);
push([bbc("i \\Pne j", [], ["i \\Pnl j"])]);

fs.writeFileSync("engine/scripts/out/proof185.json", JSON.stringify(P, null, 1));
const chains: Record<string, string[]> = {};
for (let k = 0; k + 1 < P.length; k++) chains["h" + String(k).padStart(2, "0")] = [P[k]!, P[k + 1]!];
fs.writeFileSync("engine/scripts/out/chains185.json", JSON.stringify(chains, null, 1));
console.log("states", P.length);
