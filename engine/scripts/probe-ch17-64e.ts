import { checkInferenceRules } from '../src/inferenceRules';
import { normalizeSpacing } from '../src/inferenceRules/utils';

const rL = ',m \\Pc n, \\Bb{if(i \\Pb j)}{,\\Tc c_1,}{,\\Tc c_2,},';
const rR = ',\\Bb{if(i \\Pb j)}{,m \\Pc n,\\Tc c_1,}{,m \\Pc n,\\Tc c_2,},';
console.log('raw identity', checkInferenceRules(rL, rR, rL, rR));
console.log('norm identity', checkInferenceRules(normalizeSpacing(rL), normalizeSpacing(rR), rL, rR));

const bookL = ',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},';
const bookR = ',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},';
console.log('book', checkInferenceRules(normalizeSpacing(bookL), normalizeSpacing(bookR), rL, rR));

// Concrete arms but keep Tc? 
const cL = ',i \\Pc j,\\Bb{if(i \\Pb j)}{,i \\Pb j,}{,\\Tc c_2,},';
const cR = ',\\Bb{if(i \\Pb j)}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,\\Tc c_2,},';
console.log('concrete true', checkInferenceRules(normalizeSpacing(cL), normalizeSpacing(cR), rL, rR));
