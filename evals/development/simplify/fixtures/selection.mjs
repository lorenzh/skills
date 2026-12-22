export function selection() {
  let active;
  return {
    select(id) {
      const current = { id };
      active = current;
      return () => {
        if (active === current) active = undefined;
      };
    },
    selected: () => active?.id,
  };
}
