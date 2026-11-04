from pathlib import Path

p = Path(r"src/data/theorems/Rules_of_Number_Equal_Relationship.tex")
text = p.read_text(encoding="utf-8")
lines = text.splitlines(True)

# remove bare <1> inside theorem 148 join area only
removed = 0
out = []
for i, l in enumerate(lines):
    if l.strip() == "<1>" and 1490 <= i + 1 <= 1550:
        print(f"removed <1> at line {i+1}")
        removed += 1
        continue
    out.append(l)

if removed == 0:
    print("WARNING: <1> not found")
else:
    p.write_text("".join(out), encoding="utf-8")
    print("wrote", removed, "removal(s)")
