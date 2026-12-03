/* Agent Regression Tester: every project-page field in one place.
   Numbers come from the project's published experiment and test evidence. */
const IMG = "/projects/agent-regression-tester";
const LIVE = "https://agent-regression-tester.onrender.com";
const REPO = "https://github.com/errno404/agent-regression-tester";

export const artShots = {
  comparison: { src: `${IMG}/version-comparison.webp`, alt: "Comparison view: no meaningful regression, +7.3 points with a 95% interval from -4.2 to +20.8, and pass rates of 55.2% and 62.5%", caption: "Two prompts, same model, same cases. More trials passed, but the interval includes zero." },
  cases: { src: `${IMG}/case-by-case.webp`, alt: "Case by case table: 2 regressed, 5 improved, 25 unchanged", caption: "Case by case: the two regressions an average would hide." },
  failure: { src: `${IMG}/regressed-case-key-error.webp`, alt: "Failed trial: expected root cause bad_deployment, the agent answered key_error", caption: "The regressed case. The agent saw the KeyError in the logs, then answered with a root cause that does not exist." },
  calls: { src: `${IMG}/checks-and-tool-calls.webp`, alt: "A failed trial's checks and a recorded search_logs call with its arguments and result", caption: "Every check, and every tool call with its arguments and result. This one is from the original prompt." },
  evaluation: { src: `${IMG}/rule-based-evaluation.webp`, alt: "A rule-based evaluation with 12 of 16 trials passed and the reason each failure did not pass", caption: "An evaluation run with a rule-based agent (no language model), like the ones you can start on the live app." },
  results: { src: `${IMG}/experiment-results.webp`, alt: "Chart: original prompt 53 of 96 trials passed, new prompt 60 of 96, interval includes zero", caption: "The recorded experiment." },
};

export const artProject = {
  id: "agent-regression-tester",
  cats: ["AI/LLM"],
  year: "2026",
  name: "Agent Regression Tester",
  tagline: "Find what broke when you change an AI agent.",
  status: "Live · Open source",
  period: "Dec 2026",
  headline: { value: "192", label: "real LLM runs" },
  category: "Applied AI · Evaluation",
  oneLine: "A regression testing tool for AI agents. Run evaluations, compare agent versions, and see exactly which tool calls or outcomes caused a test to fail.",
  why: "Every time an AI agent changes, I had the same question: did it actually get better, or did it just break something that used to work? An agent can give a convincing answer while calling the wrong tool, passing bad arguments or drawing a conclusion its evidence doesn't support. And a higher average can still hide cases that got worse.",
  problem: "The tool runs an agent against fixed cases, compares two versions case by case, and shows the recorded tool calls behind every failure. It checks specific behaviors against defined expectations instead of asking another model to judge.",
  highlights: [
    { area: "Evaluation engine", text: "A reusable Python engine with eight deterministic check types: tool execution, forbidden requests, arguments, successful use, structured outcomes and evidence. A trial passes only when every required check passes, and a missing trace is not treated like an agent that made no calls." },
    { area: "Agent runtime", text: "A read-only incident investigator using native function calling through the OpenAI Python SDK. The model asks for a tool; my code validates the arguments and runs it, over synthetic service health, metrics, logs and deployments." },
    { area: "Version comparison", text: "Repeated trials and a paired bootstrap over cases to show how sure I can be. It refuses to compare runs whose dataset, model settings or evaluator differ." },
    { area: "Failure investigation", text: "A React interface that goes from a regressed case straight to the task, the expectation, the answer, each check and each tool call." },
    { area: "Testing and deployment", text: "95 automated tests (Python, frontend and browser) with 96% line coverage on the evaluator. GitHub Actions verifies every change, and Render deploys only after those checks pass." },
  ],
  diagram: {
    nodes: [
      { id: "you", x: 10, y: 132, label: "Engineer", sub: "web app or CLI", tone: "edge" },
      { id: "ops", x: 190, y: 132, label: "Operations", sub: "FastAPI and CLI", tone: "core" },
      { id: "runner", x: 380, y: 132, label: "Runner", sub: "one run at a time", tone: "core" },
      { id: "agent", x: 570, y: 48, label: "Agent adapter", sub: "yours or the example", tone: "core" },
      { id: "model", x: 750, y: 48, label: "Model + tools", sub: "read-only tools", tone: "edge" },
      { id: "checks", x: 570, y: 216, label: "Evaluator", sub: "8 check types", tone: "core" },
      { id: "db", x: 750, y: 216, label: "SQLite", sub: "compare, investigate", tone: "store" },
    ],
    edges: [["you", "ops"], ["ops", "runner"], ["runner", "agent"], ["agent", "model"], ["runner", "checks"], ["checks", "db"]],
  },
  decisions: [
    { q: "Why deterministic evaluation?", a: "I wanted failures to be explainable and repeatable. Checking arguments, structured outcomes and returned evidence gives a concrete reason for each result without adding another model's judgment. The limit: it does not check every claim in a free-text explanation." },
    { q: "Why native function calling instead of an agent framework?", a: "The agent only needs a bounded loop: send the task and tool schemas, validate the requests, run the tools, return the results. Writing it directly makes execution easier to inspect and test." },
    { q: "Why SQLite?", a: "One operator and one evaluation at a time don't need a database service. WAL mode, foreign keys, parameterized SQL and unique trial IDs, and an interrupted run keeps its finished trials." },
    { q: "Why a paired bootstrap?", a: "Models are nondeterministic, so one run can make noise look like a regression. I repeat each case, compare matched case-level success rates, and resample cases rather than counting repeats as new evidence." },
    { q: "Why keep the agent separate from the evaluator?", a: "The incident agent is just one system to test. Another engineer can register their own trusted local Python adapter. The tool checks work for any agent; the diagnosis and evidence checks are built around this agent's report format." },
    { q: "Why is public inference off?", a: "I wanted people to try the real workflow without paying for every visitor's model calls. Visitors run two clearly labeled rule-based agents, with limits and temporary storage, and the recorded LLM experiment is shown separately and read-only. It is not a multi-tenant AI hosting service." },
  ],
  metrics: [
    { v: "48", l: "incident cases, 32 held out" },
    { v: "192", l: "real-model executions" },
    { v: "95", l: "automated tests" },
    { v: "96%", l: "evaluator line coverage" },
  ],
  finding: {
    title: "The regression the average hid",
    text: [
      "I ran two prompts on the same local model (Qwen2.5-7B, 4-bit), 32 held-out cases, 3 trials each. The new prompt passed 60 of 96 trials against 53 (62.5% vs 55.2%).",
      "The difference is +7.3 points with a 95% interval of −4.2 to +20.8. It met my no-meaningful-regression rule (5-point margin), but an improvement is not established. Five cases improved, two regressed and 25 did not change, and the new prompt used about 64% more prompt tokens.",
      "One case went from passing all three trials to failing all three. The agent collected the right logs, then answered key_error, a root cause that isn't one of the allowed values.",
      "This was a controlled study on synthetic incidents with one small model, and the new prompt had an advantage: some of its guidance names the log messages my simulator writes.",
    ],
    images: [artShots.cases, artShots.failure],
  },
  techGroups: [
    { label: "Languages and frameworks", items: ["Python", "FastAPI", "Pydantic", "TypeScript", "React"] },
    { label: "AI and evaluation", items: ["OpenAI", "LLM evaluation"] },
    { label: "Data and testing", items: ["SQLite", "Pytest", "Vitest", "Playwright"] },
    { label: "Build and deployment", items: ["Docker", "GitHub Actions", "Render"] },
  ],
  stack: ["Python", "FastAPI", "React", "TypeScript", "SQLite", "Docker"],
  links: [{ label: "Live app", href: LIVE }, { label: "GitHub", href: REPO }],
  hero: artShots.comparison,
  video: { src: `${IMG}/walkthrough.mp4`, poster: `${IMG}/walkthrough-poster.webp`, caption: "88-second captioned walkthrough: a rule-based run, then the recorded LLM experiment." },
  images: [artShots.evaluation, artShots.calls],
  article: "agent-regression-tester-end-to-end",
  card: {
    category: "Applied AI · Evaluation",
    title: "Agent Regression Tester",
    desc: "A regression testing tool for AI agents. Run evaluations, compare agent versions, and see exactly which tool calls or outcomes caused a test to fail.",
    metric: "192 real LLM executions · 95 automated tests",
    tech: "Python · FastAPI · React · TypeScript · SQLite · Docker",
    links: [{ label: "Live app", href: LIVE }, { label: "GitHub", href: REPO }, { label: "How I built it", href: "/blog/agent-regression-tester-end-to-end", internal: true }],
  },
};
