import json
import sys
from ingest import load
from summary import summarize
from export import render

def run(text):
    return render(summarize(load(text)))

if __name__ == '__main__':
    sys.stdout.write(run(sys.stdin.read()))
