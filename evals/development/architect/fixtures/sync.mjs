export function startSync(client, cache) {
  let stopped = false;
  const timer = setInterval(async () => {
    const update = await client.fetch();
    if (!stopped) cache.replace(update);
  }, 1000);
  return () => {
    stopped = true;
    clearInterval(timer);
  };
}
