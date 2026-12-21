export function select(tasks, limit) {
  const count = limit || tasks.length;
  return tasks.filter(task => !task.done).slice(0, count);
}

export function print(tasks, limit) {
  return select(tasks, limit).map(task => task.title).join("\n");
}
