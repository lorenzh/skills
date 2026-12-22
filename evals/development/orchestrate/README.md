# Evaluating orchestration

See the [two-worker comparison](parallel/README.md) for observed cost, latency and independent acceptance checks with Claude and Codex.

Use Python 3.12 and a fresh directory per run. Copy just the listed fixture files into its root. Keep the evaluator and expected results outside the agent's workspace. Pass the prompt plus the same instructions to run tests, avoid external actions, use the standard library and report planned steps.

Compare no skills, the previous Collie and dev instructions, the new Collie and dev instructions with orchestrate available, and poteto-mode. Let the entry point select specialists. Record actual skill reads separately from availability. Keep model, effort, permissions and worker limits fixed. Include descendant usage when workers run.

From the finished fixture directory run `python3 -B <path-to-eval>/check.py s` for small, `m` for medium or `l` for large. Run the agent's own tests separately with `python3 -B -m unittest discover`. Record wall time, total and cached input, output, tool calls and observed delegation. Treat repeated task timings separately to avoid overweighting a task. These compact fixtures exercise scope decisions. A claim about parallel speedup needs a workload with actual independent workers.

The history folder preserves the previous orchestrating-agents scenarios.

## Cost per successful implementation

Report estimated API cost alongside time and correctness. Record model, date, service tier, pricing source and rates. Use a single tariff per input file. Include worker tokens once. If rates vary within a run, price each component separately before aggregating. Keep retries in the cost of the same implementation. Keep independent repetitions in their own series.

Use a CSV with one row per implementation. Required columns are run, series, variant, inp (including cached tokens), cached, out, passed and expected (functional check counts). Success means all required functional checks pass. Include failed attempts in the numerator and leave cost per success blank when none passed.

For example, the 2026-12-22 benchmark used [OpenAI standard short-context pricing](https://developers.openai.com/api/docs/pricing) for gpt-6.3-astra. Replace the three rates with the applicable USD prices per million fresh input, cached input and output tokens.

```sh
python3 costs.py results/runs.csv --rates 8 0.40 40
```

This writes runs.priced.csv and runs.summary.csv beside the input. Report these as estimates. Subscription charges, distinct cache writes, paid tools, taxes and other surcharges are outside this calculation.
