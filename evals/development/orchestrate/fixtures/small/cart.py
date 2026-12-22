def total(items):
    return sum(i['price'] * (i.get('qty') or 1) for i in items)
