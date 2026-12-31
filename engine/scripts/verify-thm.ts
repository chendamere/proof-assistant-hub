/** Verify one theorem: npx tsx engine/scripts/verify-thm.ts --thm=100 [--chapter=NAME] */
const num = process.argv.find((a) => a.startsWith('--thm='))?.slice(6) ?? '100';
if (!process.argv.some((a) => a.startsWith('--chapter='))) process.argv.push('--chapter=Rules_of_Node_Connectivity');
process.argv.push(`--num=${num}`, '--out=engine/scripts/out/recheck-one.jsonl');
await import('./verify-all-chapters');
