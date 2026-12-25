"""python _kit/snap.py <work dir> <round> [key,key,...]: snapshot the built scene just after each anchor."""
import json, os, re, subprocess, sys

work, n = os.path.abspath(sys.argv[1]), sys.argv[2]
html = open(os.path.join(work, "video", "index.html")).read()
E = json.loads(re.search(r'\{"E": \{.*?\}, "end": [0-9.]+\}', html).group(0))["E"]
keys = sys.argv[3].split(",") if len(sys.argv) > 3 else [k for k in E if k != "end"][::2]
at = ",".join(str(round(min(E[k] + 0.7, E["end"] - 0.1), 2)) for k in keys)
r = subprocess.run(["npx", "hyperframes", "snapshot", "video", "--at", at, "--no-end", "-o", f"snaps/round{n}"], cwd=work, capture_output=True, text=True)
print((r.stdout + r.stderr)[-900:])
print(sorted(os.listdir(os.path.join(work, "snaps", f"round{n}"))))
