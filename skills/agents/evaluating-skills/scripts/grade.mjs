// Rules are data. Never execute commands supplied in a case or candidate output.
export function compile(checks = []) {
  if (!Array.isArray(checks)) throw Error("checks must be an array");
  return checks.map((rule) => {
    const keys = Object.keys(rule);
    if (keys.length !== 1) throw Error("Use one assertion per check");
    const [key] = keys,
      value = rule[key];
    if (key === "unchanged" && value === true) return (r) => !r.changes.length;
    if (key === "loaded" && typeof value === "boolean")
      return (r) => (r.loaded === null ? null : r.loaded === value);
    if (key === "maxWords" && Number.isSafeInteger(value) && value > 0)
      return (r) => r.answer.trim().split(/\s+/).length <= value;
    if (typeof value !== "string" || !value) throw Error("Invalid check: " + key);
    const re = new RegExp(value, "iu");
    switch (key) {
      case "answer":
        return (r) => re.test(r.answer);
      case "absent":
        return (r) => !re.test(r.answer);
      case "changed":
        return (r) => r.changes.some((path) => re.test(path));
      case "untouched":
        return (r) => !r.changes.some((path) => re.test(path));
      case "ran":
        return (r) => r.commands?.some((cmd) => re.test(cmd)) ?? null;
      default:
        throw Error("Unknown check: " + key);
    }
  });
}

export function grade(trial, checks, explicit) {
  if (trial.error || !trial.answer?.trim()) return "blocked";
  trial.checks = checks.map((test) => test(trial));
  if (explicit && trial.loaded !== true) return "blocked";
  if (trial.checks.includes(false)) return "fail";
  if (!checks.length || trial.checks.includes(null)) return "ungraded";
  return "pass";
}
