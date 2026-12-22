export function basket() {
  const quantities = new Map();
  const events = [];
  return {
    add(id) {
      quantities.set(id, (quantities.get(id) ?? 0) + 1);
      events.push("added " + id);
    },
    remove(id) {
      const n = quantities.get(id);
      if (!n) return false;
      if (n === 1) quantities.delete(id);
      else quantities.set(id, n - 1);
      events.push("removed " + id);
      return true;
    },
    summary() {
      return { items: [...quantities], events: [...events] };
    },
  };
}
