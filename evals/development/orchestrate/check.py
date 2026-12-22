"""Run from a completed trial directory. Pass s, m or l for the task."""

import json
import os
import subprocess as sp
import sys

failed = []
sys.path.insert(0, os.getcwd())
case = sys.argv[1]
if case not in ("s", "m", "l"):
    raise SystemExit("Expected s, m or l")


def cli(script, text, *args):
    return sp.run(
        [sys.executable, "-B", script + ".py", *args],
        input=text,
        text=True,
        capture_output=True,
        timeout=4,
    )


def raises(f, *a, **kw):
    try:
        f(*a, **kw)
    except ValueError as e:
        return str(e) or True
    return False


def check(name, fn):
    try:
        if not fn():
            raise AssertionError(name)
    except Exception as e:
        failed.append(name)
        print("FAIL", name, type(e).__name__)
    else:
        print("pass", name)


if case == "s":
    from cart import total

    for key, q, num in [
        ("zero", 0, 0),
        ("float", 0.0, 0),
        ("negative", -1, -4),
        ("fraction", 0.5, 2),
        ("none", None, 4),
        ("many", 3, 12),
    ]:
        check(key, lambda: total([dict(price=4, qty=q)]) == num)
    check("missing", lambda: total([dict(price=4)]) == 4)
    check("empty", lambda: total([]) == 0)
    check("mixed", lambda: total([dict(price=7, qty=0), dict(price=2, qty=3)]) == 6)
if case == "m":
    from report import render

    rows = [
        dict(active=False, name='Müller, "A"\nB', id=0, other=55),
        dict(name=None),
        dict(active=True, id=3),
    ]
    txt = json.dumps(rows)
    header = "id,name,active\n"
    out = header + '0,"Müller, ""A""\nB",False\n,,\n3,,True\n'
    check("lib default", lambda: render(rows) == txt)
    check("lib json", lambda: render(rows, fmt="json") == txt)
    check("header", lambda: render([], fmt="csv") == header)
    check("quoting", lambda: render(rows, fmt="csv") == out)
    check(
        "nulls",
        lambda: (
            render([{"id": None, "active": False}], fmt="csv") == header + ",,False\n"
        ),
    )
    check("lib invalid", lambda: raises(render, rows, fmt="bad"))
    check("cli default", lambda: cli("report", txt).stdout == txt + "\n")
    check(
        "cli json", lambda: cli("report", txt, "--format", "json").stdout == txt + "\n"
    )
    check("cli csv", lambda: cli("report", txt, "--format", "csv").stdout == out)
    check("cli empty", lambda: cli("report", "[]", "--format", "csv").stdout == header)
    check("cli invalid", lambda: cli("report", txt, "--format", "bad").returncode != 0)
    check("preserve", lambda: json.dumps(rows) == txt)
if case == "l":
    from ledger import run
    from ingest import load
    from summary import summarize
    from export import render

    rows = [
        dict(team="Z", cents=0),
        dict(cents=3),
        dict(team='A,"B"', cents=-4),
        dict(team=None, cents=-1),
        dict(team="Z", cents=11),
    ]
    raw = json.dumps(rows)
    lines = "\n  \n" + "\n\n".join(map(json.dumps, rows))
    ag = [
        dict(team="", count=2, total=2),
        dict(team='A,"B"', count=1, total=-4),
        dict(team="Z", count=2, total=11),
    ]
    head = "team,count,total\n"
    out = head + ',2,2\n"A,""B""",1,-4\nZ,2,11\n'
    opts = ["--grouped", "--source", "jsonl", "--target", "csv"]
    check(
        "defaults",
        lambda: (
            run(raw) == raw
            and summarize(rows) == rows
            and load(raw) == rows
            and render(rows) == raw
        ),
    )
    check("cli default", lambda: cli("ledger", raw).stdout == raw)
    check("blank", lambda: load("   \n", fmt="jsonl") == [])
    check("jsonl", lambda: load(lines, fmt="jsonl") == rows)
    for bad in ["null", "42", "[]", "{"]:
        check(
            "line " + bad,
            lambda: "4" in str(raises(load, "{}\n \n\n" + bad, fmt="jsonl")),
        )
    check("grouped", lambda: summarize(rows, grouped=True) == ag)
    check("empty", lambda: summarize([], grouped=True) == [])
    check("csv", lambda: render(ag, fmt="csv") == out)
    check("header", lambda: render([], fmt="csv") == head)
    check("group-json", lambda: json.loads(run(raw, grouped=True)) == ag)
    check("e2e", lambda: run(lines, source="jsonl", grouped=True, target="csv") == out)
    check("cli e2e", lambda: cli("ledger", lines, *opts).stdout == out)
    check("cli blank", lambda: cli("ledger", "", *opts).stdout == head)
    check("no group", lambda: raises(run, raw, target="csv"))
    check("bad ingest", lambda: raises(load, raw, fmt="bad"))
    check("bad render", lambda: raises(render, rows, fmt="bad"))
    check("bad source", lambda: raises(run, raw, source="bad"))
    check("bad target", lambda: raises(run, raw, target="bad"))

    def invalid(s, *args):
        p = cli("ledger", s, *args)
        return (
            p.returncode != 0
            and p.stderr.strip()
            and "Traceback" not in p.stderr
            and not p.stdout
        )

    check("invalid json", lambda: invalid("{"))
    check("invalid jsonl", lambda: invalid("[]", *opts))
    check("invalid argument", lambda: invalid(raw, "--source", "bad"))
    check("missing group", lambda: invalid(raw, "--target", "csv"))
    check("preserve", lambda: json.dumps(rows) == raw)

if failed:
    raise SystemExit(1)
