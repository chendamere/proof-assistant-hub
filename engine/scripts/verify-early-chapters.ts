/** Verify the first four chapters. */
process.argv.push(
  '--chapter=Rules_of_Operators,Rules of Three Fundamental Relationships,Theorems_of_Relationship_of_Node_Value_Comparison,Theorems_of_Node_Null_Comparison',
  '--out=engine/scripts/out/early-failures.jsonl'
);
await import('./verify-all-chapters');
