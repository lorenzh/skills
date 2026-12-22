import json


def save(limit):
    return json.dumps({"cap": limit})
