export function notify(previous, current) {
  if (!previous) return false;
  return previous !== "done" && current !== previous;
}
