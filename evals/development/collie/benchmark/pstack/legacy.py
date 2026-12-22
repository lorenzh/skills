"""Check alias provenance after loading locally generated attrs data.

Run only on trusted local code. Both arguments point to source snapshot roots.
"""
from pathlib import Path
import os
import subprocess
import sys


def run(root, script, data=None):
    return subprocess.run(
        [sys.executable, "-BS", "-c", script],
        cwd=root,
        env={"PATH": os.environ["PATH"], "PYTHONPATH": str(root / "src")},
        input=data,
        capture_output=True,
        check=True,
    ).stdout


if __name__ == "__main__":
    base, candidate = [Path(p).resolve() for p in sys.argv[1:]]
    payload = run(base, """
import attrs, pickle, sys
@attrs.define
class C:
    x: int
    _y: int
    z: int = attrs.field(alias="_z_")
sys.stdout.buffer.write(pickle.dumps(tuple(attrs.fields(C))))
""")
    observed = run(candidate, """
import pickle, sys
fields = pickle.loads(sys.stdin.buffer.read())
print([(f.name, f.alias, getattr(f, "alias_is_default", None)) for f in fields])
""", payload)
    print(observed.decode().strip())
    expected = [("x", "x", True), ("_y", "y", True), ("z", "_z_", False)]
    if observed.decode().strip() != repr(expected):
        sys.exit(1)
