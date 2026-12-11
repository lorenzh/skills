// Reads a claude -p stream-json transcript: models, cost, Skill calls, SKILL.md reads, Bash commands,
// and each Bash command paired with its captured output (runs), for graders that check proof records.
export function transcript(raw) {
  const t = { models: [], cost: null, skills: [], skillRead: false, commands: [], runs: [] }, byId = new Map();
  for (const line of raw.split("\n")) {
    let m; try { m = JSON.parse(line); } catch { continue; }
    for (const c of m.message?.content ?? []) {
      if (c.type === "tool_use") {
        if (c.name === "Skill") t.skills.push(String(c.input?.skill ?? "").replace(/^.*:/, ""));
        if (c.name === "Read" && /reviewing-changes\/SKILL\.md$/.test(c.input?.file_path ?? "")) t.skillRead = true;
        if (c.name === "Bash") { const run = { command: String(c.input?.command ?? ""), output: "" }; t.commands.push(run.command.slice(0, 400)); t.runs.push(run); byId.set(c.id, run); }
      }
      if (c.type === "tool_result" && byId.has(c.tool_use_id)) {
        byId.get(c.tool_use_id).output = typeof c.content === "string" ? c.content : (c.content ?? []).map((x) => x.text ?? "").join("\n");
      }
    }
    if (m.type === "result") { t.models = Object.keys(m.modelUsage ?? {}); t.cost = m.total_cost_usd; }
  }
  return t;
}
