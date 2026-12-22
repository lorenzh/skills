export function preview(jobs) {
  return jobs.map(({ id, status }) => ({ id, status }));
}

export function asJSON(jobs) {
  return JSON.stringify(preview(jobs).filter(job => job.status === "done"));
}

export function save(selection, write) {
  const rows = JSON.parse(asJSON(selection));
  write(rows.map(row => row.id).join("\n"));
}
