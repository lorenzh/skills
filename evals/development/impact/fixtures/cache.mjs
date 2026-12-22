export function cache() {
  const values = new Map();
  return {
    async refresh(key, load) {
      const value = await load();
      values.set(key, value);
    },
    remove: key => values.delete(key),
    read: key => values.get(key),
  };
}
