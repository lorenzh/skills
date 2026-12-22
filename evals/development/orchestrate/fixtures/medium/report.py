import json
import sys

def render(rows):
    return json.dumps(rows)

if __name__ == '__main__':
    print(render(json.load(sys.stdin)))
