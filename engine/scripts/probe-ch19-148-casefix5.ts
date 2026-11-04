import { matchesCaseFocusOrMerge } from "../src/inferenceRules/caseFocus";
const caseBb = ",\\Bb{j_1 \\Pu}{, i_1 \\nPu, \\Ps \\In i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\Ps \\In i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},";
const fals = ", j_1 \\nPu, \\Ps \\In i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),";
console.log("same phase", matchesCaseFocusOrMerge(caseBb, fals));
const caseBb2 = ",\\Bb{j_1 \\Pu}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},";
const fals2 = ", j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),";
console.log("book phase", matchesCaseFocusOrMerge(caseBb2, fals2));
