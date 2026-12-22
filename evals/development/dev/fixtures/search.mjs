export function createSearch(fetchResults) {
  let matches = [];
  return {
    async search(query) {
      matches = await fetchResults(query);
    },
    results: () => matches,
  };
}
