"""Price a benchmark CSV at one explicit USD tariff per million tokens."""

import argparse
import csv
from collections import defaultdict
from decimal import Decimal
from pathlib import Path


def price(row, rates):
    total, cached, output = (int(row[key]) for key in ("inp", "cached", "out"))
    fresh = total - cached
    if min(fresh, cached, output) < 0 or fresh != int(row.get("fresh", fresh)):
        raise ValueError(f"Inconsistent token counts in {row['run']}")
    parts = [tokens * rate / 1_000_000 for tokens, rate in zip((fresh, cached, output), rates)]
    return dict(zip(("input_usd", "cached_usd", "output_usd", "total_usd"), parts + [sum(parts)]))


def calculate(rows, rates):
    if len(rates) != 3 or any(not r.is_finite() or r < 0 for r in rates):
        raise ValueError("Expected three nonnegative finite rates")
    groups = defaultdict(list)
    for row in rows:
        row.update(price(row, rates))
        groups[row["series"], row["variant"]].append(row)
    for (series, variant), runs in groups.items():
        total = sum(r["total_usd"] for r in runs)
        passed = 0
        for run in runs:
            actual, expected = int(run["passed"]), int(run["expected"])
            if not 0 <= actual <= expected or expected == 0:
                raise ValueError(f"Invalid test counts in {run['run']}")
            passed += actual == expected
        yield dict(series=series, variant=variant, runs=len(runs), successful=passed,
                   total_usd=total, usd_per_success=total / passed if passed else "")


def write(path, rows):
    with path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]))
        writer.writeheader()
        for row in rows:
            writer.writerow({k: format(v, ".8f") if isinstance(v, Decimal) else v
                             for k, v in row.items()})


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("measurements", type=Path)
    parser.add_argument("--rates", nargs=3, type=Decimal, required=True,
                        metavar=("FRESH", "CACHED", "OUTPUT"))
    args = parser.parse_args()
    with args.measurements.open(newline="", encoding="utf-8") as stream:
        rows = list(csv.DictReader(stream))
    if not rows:
        parser.error("No measurements")
    summary = list(calculate(rows, args.rates))
    write(args.measurements.with_suffix(".priced.csv"), rows)
    write(args.measurements.with_suffix(".summary.csv"), summary)
