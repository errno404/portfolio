/* Agent Regression Tester: the short case study shown on its project page.
   Every number comes from the project's published experiment and test evidence. */
const IMG = "/projects/agent-regression-tester";
const LIVE = "https://agent-regression-tester.onrender.com";
const REPO = "https://github.com/rishi-swe/agent-regression-tester";
const DESC = "A regression testing tool for AI agents that evaluates tool execution, compares agent versions and helps engineers investigate behavioral failures.";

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
  tagline: "Agent evaluation tool",
  oneLine: DESC,
  status: "Live · Open source",
  period: "Dec 2026",
  headline: { value: "192", label: "real LLM trials" },
  category: "Applied AI · Evaluation Engineering",
  links: [{ label: "Live application", href: LIVE }, { label: "GitHub", href: REPO }],
  metrics: [
    { v: "48", l: "evaluation cases" },
    { v: "192", l: "held-out real LLM trials" },
    { v: "95", l: "automated tests" },
    { v: "96%", l: "evaluator line coverage" },
  ],
  hero: artShots.comparison,
  problem: "Changes to an AI agent can improve its overall performance while introducing failures in specific tasks. I built Agent Regression Tester to identify those regressions and make agent behavior easier to evaluate and debug.",
  highlights: [
    { area: "Deterministic evaluation", text: "Validates tool arguments, execution results and structured task outcomes against predefined expectations." },
    { area: "Regression analysis", text: "Compares repeated trials across matched evaluation cases using a paired bootstrap to estimate uncertainty." },
    { area: "Failure investigation", text: "Connects failed assertions to recorded tool calls, returned evidence and agent responses." },
  ],
  architecture: "The evaluation engine is independent of the reference agent. A shared runner executes agents through an adapter, evaluates their behavior and persists trial results in SQLite. The React interface and command-line interface use the same evaluation engine.",
  diagram: {
    nodes: [
      { id: "you", x: 10, y: 132, label: "Engineer", sub: "web app or CLI", tone: "edge" },
      { id: "runner", x: 230, y: 132, label: "Runner", sub: "one run at a time", tone: "core" },
      { id: "agent", x: 450, y: 48, label: "Agent adapter", sub: "agent under test", tone: "core" },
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
      "Across 192 held-out trials, the candidate prompt passed more evaluations but introduced regressions in two cases and increased prompt token usage by approximately 64%. The 95% bootstrap interval did not establish an improvement.",
      "Both regressed cases included unsuccessful trials in which the agent retrieved relevant logs but returned an unsupported root-cause classification. The recorded execution evidence made it possible to identify the mismatch between the observed error and the required diagnosis.",
      "The experiment used controlled synthetic incidents and one local language model. The candidate prompt included simulator-specific guidance; the complete methodology and limitations are documented in the repository.",
    ],
    image: artShots.failure,
    report: `${REPO}/blob/main/experiments/REPORT.md`,
  },
  tryIt: "The hosted application supports interactive rule-based evaluations and exploration of recorded LLM experiments. Real-model evaluations can be run locally.",
  stack: ["Python", "FastAPI", "React", "TypeScript", "SQLite", "Docker", "OpenAI SDK"],
  article: "agent-regression-tester-end-to-end",
  card: {
    category: "Applied AI · Evaluation",
    title: "Agent Regression Tester",
    desc: DESC,
    metric: "192 real LLM trials · 95 automated tests",
    tech: "Python · FastAPI · React · TypeScript",
    links: [{ label: "Live app", href: LIVE }, { label: "GitHub", href: REPO }, { label: "Article", href: "/blog/agent-regression-tester-end-to-end", internal: true }],
  },
};
