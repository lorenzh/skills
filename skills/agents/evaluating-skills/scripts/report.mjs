import fs from "node:fs";
import path from "node:path";

export function report(dest, data) {
  const save = (file, obj) => fs.writeFileSync(path.join(dest,file), JSON.stringify(obj,null,2)+"\n");
  const { rows, suite } = data;
  const mutations = rows.filter(r => r.arm === "mutant").map(m => {
    const control = rows.find(r => r.arm === "candidate" && r.id === m.id && r.trial === m.trial);
    const outcome = control?.status !== "pass" ? "inconclusive" :
      m.status === "fail" ? "detected" : m.status === "pass" ? "survived" : "inconclusive";
    return { id:m.id, trial:m.trial, outcome };
  });
  save("report.json", { ...data, mutations, suite: undefined, cases: suite.evals.map(({id,prompt,checks,expected_output}) =>
    ({id,prompt,checks,expected_output})) });
  save("blind.json", rows.filter(r => r.answer).map(({label,id,answer,changes,artifacts}) =>
    ({label,id,answer,changes,artifacts})).sort((a,b) => a.label.localeCompare(b.label)));
  const lines = ["| Case | Client | Version | Run | Checks | Seconds | Fresh | Cached | Output | USD |",
    "|---|---|---|---|---|---|---|---|---|---|"];
  for (const r of rows) {
    lines.push("| " + [r.id,r.client,r.arm,r.trial,r.status,r.seconds,r.fresh,r.cached,r.output,
      r.cost?.toFixed(4)].map(x => x ?? "—").join(" | ") + " |");
  }
  for (const m of mutations) lines.push("", "Mutation " + m.id + " (run " + m.trial + ") · " + m.outcome);
  fs.writeFileSync(path.join(dest,"summary.md"),lines.join("\n")+"\n");
}
