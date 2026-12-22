import current
import old


for limit in (0, 1, 10):
    data = old.save(limit)
    print(limit, current.load(data), current.allowed(data))
