import json


def save(limit):
    return json.dumps({"limit": limit})


def load(text):
    row = json.loads(text)
    return row.get("limit", row.get("cap") or 10)


def allowed(text):
    return load(text) > 0
