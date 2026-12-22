import argparse
import csv
import json
import sys

parser = argparse.ArgumentParser()
parser.add_argument("file")
parser.add_argument("--csv", action="store_true")
args = parser.parse_args()
with open(args.file, encoding="utf-8") as stream:
    rows = json.load(stream)
if args.csv:
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(["id", "name"])
    writer.writerows((row["id"], row["name"]) for row in rows)
else:
    print(json.dumps(rows))
