export function inbox(load) {
  let selected;
  let messages = [];
  return {
    async open(id) {
      selected = id;
      messages = await load(id);
    },
    view() {
      return { selected, messages };
    }
  };
}
