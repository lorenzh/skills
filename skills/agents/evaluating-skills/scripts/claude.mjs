import { spawn } from "node:child_process";

export function parse(raw, name) {
  let answer = "", usage, model, cost, error, loaded = null;
  const commands = [], pending = new Map();
  for (const line of raw.split("\n").filter(Boolean)) {
    const e = JSON.parse(line);
    if (e.type === "system" && e.model) model = e.model;
    for (const item of e.message?.content ?? []) {
      if (item.type === "tool_use") pending.set(item.id, item);
      if (item.type !== "tool_result") continue;
      const call = pending.get(item.tool_use_id);
      if (item.is_error || !call) continue;
      const input = call.input;
      if (call.name === "Skill" && input.skill?.split(":").pop() === name) loaded = true;
      if (call.name === "Read" && input.file_path?.endsWith("/" + name + "/SKILL.md")) loaded = true;
      if (call.name === "Bash") commands.push(input.command);
    }
    if (e.type === "result") {
      if (e.is_error) error = "Claude error";
      answer = e.result;
      usage = e.usage;
      cost = e.total_cost_usd;
    }
  }
  if (!usage) error = "No completed turn";
  const cached = usage?.cache_read_input_tokens ?? 0;
  const fresh = (usage?.input_tokens ?? 0) + (usage?.cache_creation_input_tokens ?? 0);
  return { answer, loaded, error, commands, model, fresh, cached, output: usage?.output_tokens, cost };
}

export async function execute({ model, cwd, prompt, write, name }) {
  const tools = "Read,Glob,Grep,Skill" + (write ? ",Edit,Write" : "");
  const args = ["-p", "--model", model, "--setting-sources", "project", "--strict-mcp-config",
       "--no-session-persistence", "--output-format", "stream-json", "--verbose",
       "--permission-mode", "dontAsk", "--tools", tools + ",Bash", "--allowedTools",
       tools + ",Bash(cat:*),Bash(ls:*),Bash(rg:*),Bash(git status:*),Bash(git diff:*)" +
       (write ? ",Bash(node --test:*)" : ""), "--", prompt];
  const raw = await new Promise((resolve, reject) => {
    const p = spawn("claude", args, { cwd, stdio: ["ignore", "pipe", "ignore"], timeout: 300000 });
    let text = "";
    p.stdout.setEncoding("utf8");
    p.stdout.on("data", chunk => { text += chunk; });
    p.on("error", reject);
    p.on("close", code => code === 0 ? resolve(text) : reject(Error("Claude exited " + (code ?? "on signal"))));
  });
  return parse(raw, name);
}
