import { just, ensure } from '../ch23m-lab';
const thm = Number(process.argv[2]);
const pairs = process.argv.slice(3);
for (let i = 0; i + 1 < pairs.length; i += 2) console.log(i/2, just(thm, pairs[i]!, pairs[i+1]!) ?? 'FAIL');
