/* Agent Regression Tester: the short case study shown on its project page.
   Every number comes from the project's published experiment and test evidence. */
const IMG = "/projects/agent-regression-tester";
const LIVE = "https://agent-regression-tester.onrender.com";
const REPO = "https://github.com/errno404/agent-regression-tester";
const DESC = "Regression testing for tool-calling AI agents. Run evaluations, compare versions and investigate failures using recorded execution evidence.";

export const artShots = {
  comparison: { src: `${IMG}/version-comparison.webp`, alt: "Comparison view: pass rates of 55.2% and 62.5%, a difference of +7.3 points and a 95% interval from -4.2 to +20.8", caption: "Comparing two prompt versions. The interval includes zero, so the tool does not call it an improvement." },
  cases: { src: `${IMG}/case-by-case.webp`, alt: "Case by case table showing 2 regressed, 5 improved and 25 unchanged cases", caption: "The same comparison, case by case." },
  failure: { src: `${IMG}/regressed-case-key-error.webp`, alt: "A failed trial: the expected root cause is bad_deployment and the agent answered key_error", caption: "Investigating a regression: the agent answered key_error, which is not an allowed root-cause label." },
};

export const artProject = {
  id: "agent-regression-tester",
  caseStudy: true,
  cats: ["AI/LLM"],
  year: "2026",
  name: "Agent Regression Tester",
  tagline: "Regression testing for tool-calling AI agents.",
  oneLine: DESC,
  status: "Live · Open source",
  period: "Dec 2026",
  headline: { value: "192", label: "real LLM trials" },
  category: "Applied AI · Evaluation",
  links: [{ label: "Live application", href: LIVE }, { label: "GitHub", href: REPO }],
  metrics: [
    { v: "48", l: "evaluation cases" },
    { v: "192", l: "held-out real LLM executions" },
    { v: "95", l: "automated tests" },
    { v: "96%", l: "evaluator line coverage" },
  ],
  hero: artShots.comparison,
  why: "A new agent version can perform better on average while breaking individual behaviors. I built this tool to detect those regressions and inspect the evidence behind them.",
  highlights: [
    { area: "Deterministic evaluation", text: "Validate tool arguments, execution results and structured task outcomes against predefined expectations." },
    { area: "Version comparison", text: "Compare repeated evaluations using matched cases and statistical uncertainty. Both runs must share the model, its settings, the cases and the tool data." },
    { area: "Failure investigation", text: "Inspect failed assertions, recorded tool calls and the agent's structured response." },
  ],
  architecture: "The web app and command line share one evaluation engine. A runner calls the agent through a small adapter, checks each trial and stores it in SQLite. The agent being tested investigates synthetic incidents with four read-only tools. A trial passes only when every required check passes, and if a required check needs a trace that is missing, the trial is marked invalid instead of being guessed at. On the hosted app, visitors can run two rule-based agents, not a language model, compare them and open any failure. The recorded LLM runs there are read-only.",
  diagram: {
    nodes: [
      { id: "you", x: 10, y: 132, label: "Engineer", sub: "web app or CLI", tone: "edge" },
      { id: "runner", x: 230, y: 132, label: "Runner", sub: "one run at a time", tone: "core" },
      { id: "agent", x: 450, y: 48, label: "Agent adapter", sub: "model and tools", tone: "core" },
      { id: "checks", x: 450, y: 216, label: "Evaluator", sub: "returns check results", tone: "core" },
      { id: "db", x: 450, y: 132, label: "SQLite", sub: "runner saves trials", tone: "store" },
    ],
    edges: [["you", "runner"], ["runner", "agent"], ["runner", "db"], ["runner", "checks"]],
  },
  experiment: {
    rates: [
      { v: "55.2%", l: "baseline pass rate (53 of 96)" },
      { v: "62.5%", l: "candidate pass rate (60 of 96)" },
    ],
    text: [
      "I compared two prompts for the same local language model (Qwen2.5-7B-Instruct, 4-bit) across 32 held-out cases, with three trials per case for each version. The candidate passed 60 of 96 trials against 53 for the baseline, but two individual cases regressed and prompt token usage increased by approximately 64%. The uncertainty interval did not establish an improvement.",
      "In both regressed cases the failed trials answered key_error. The agent had searched the logs and the KeyError really was there, but key_error is not one of the allowed root-cause labels, so the report was rejected. The correct label was bad_deployment.",
      "The incidents are synthetic, and the candidate prompt had a simulator-specific advantage: it names log messages the simulator writes.",
    ],
    image: artShots.failure,
    report: `${REPO}/blob/main/experiments/REPORT.md`,
  },
  stack: ["Python", "FastAPI", "React", "TypeScript", "SQLite", "Docker", "OpenAI SDK"],
  article: "agent-regression-tester-end-to-end",
  card: {
    category: "Applied AI · Evaluation",
    title: "Agent Regression Tester",
    desc: DESC,
    metric: "192 real LLM executions · 95 automated tests",
    tech: "Python · FastAPI · React · TypeScript",
    links: [{ label: "Live app", href: LIVE }, { label: "GitHub", href: REPO }, { label: "Article", href: "/blog/agent-regression-tester-end-to-end", internal: true }],
  },
};
