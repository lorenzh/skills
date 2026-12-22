export function createQueue() {
  const entries = [];
  let empty = true;
  return {
    add(value) {
      entries.push(value);
      empty = false;
    },
    take() {
      if (empty) return undefined;
      const first = entries.shift();
      if (entries.length === 0) empty = true;
      return first;
    },
    isEmpty() {
      return empty;
    },
  };
}
