/* Blog posts. Body is an array of blocks: { p }, { h }, { ul: [] }, { code }, { diagram }, { img }, { links }. */
import { artShots } from "./art.js";

export const posts = [
  {
    slug: "agent-regression-tester-end-to-end",
    title: "When a higher agent evaluation score hides regressions",
    date: "2026-12-03",
    tags: ["AI Agents", "Evaluation", "Reliability"],
    excerpt:
      "A new prompt passed more trials than the old one. Two cases still got worse, both in the same way.",
    body: [
      { p: "I evaluated two prompt versions of the same tool-calling agent across 32 held-out cases, running each case three times per version. The baseline passed 53 of 96 trials, while the candidate passed 60. Despite the higher overall pass rate, two individual cases regressed." },
      { h: "What the average hides" },
      { p: "Case by case, five cases improved, 25 were unchanged and two regressed. One regressed case went from passing all three trials to failing all three; the other dropped from three passes to two." },
      { p: "The candidate also used approximately 64% more prompt tokens. A single pass rate shows neither of these trade-offs." },
      { img: artShots.cases },
      { h: "Investigating a regression" },
      { p: "The reference agent investigates synthetic service incidents with four read-only tools: service health, metrics, logs and deployment history. It then returns a structured diagnosis, choosing a root cause from a fixed set of classifications." },
      { p: "In the case that failed all three trials, the agent's tool calls executed successfully and the logs it retrieved contained a KeyError. It returned key_error as the root cause. That classification is unsupported; the expected diagnosis was bad_deployment. The failed trial in the other regressed case made the same mistake." },
      { p: "The error the agent observed was real, but it did not turn that observation into the required diagnosis. Successful tool execution does not guarantee a correct task outcome." },
      { img: artShots.failure },
      { h: "Evaluating agent behavior" },
      { p: "The evaluator applies deterministic checks to tool selection, arguments, execution results, the structured outcome and the cited evidence. Each check passes or fails independently and sits next to the recorded tool calls, so a failed trial points to a specific unmet expectation." },
      { p: "These checks provide debugging evidence, not an explanation of why the model behaved as it did. They also do not evaluate every semantic claim in a free-form explanation." },
      { h: "Repeated trials and uncertainty" },
      { p: "I refined the candidate prompt on 16 development cases, froze both versions, and only then ran the 32 held-out cases. Repeating each case captures run-to-run variation, but three trials of one case are not three independent observations. I therefore used a paired case-cluster bootstrap, which resamples whole cases and compares each case with itself across versions." },
      { p: "The observed difference was +7.3 percentage points, with a 95% interval from −4.2 to +20.8. The experiment did not establish an improvement. It met the project's predefined no-meaningful-regression criterion against a five-point margin, which does not establish that the two versions are equivalent." },
      { p: "The environment is synthetic, the model is a single local one (Qwen2.5-7B-Instruct, 4-bit), and the candidate prompt had a simulator-specific advantage: it referred to log messages the simulator produces." },
      { h: "Engineering takeaway" },
      { p: "An aggregate score is a useful summary, but it should not be the only thing that decides whether an agent change ships. I want to see which individual behaviors changed, inspect the evidence behind them and know how much the data can actually support." },
      { links: [
        { label: "Project page", href: "/projects/agent-regression-tester" },
        { label: "Live app", href: "https://agent-regression-tester.onrender.com" },
        { label: "GitHub", href: "https://github.com/rishi-swe/agent-regression-tester" },
        { label: "Experiment report", href: "https://github.com/rishi-swe/agent-regression-tester/blob/main/experiments/REPORT.md" },
      ] },
    ],
  },
  {
    slug: "billing-same-request-twice",
    title: "The same charge request, sent twice",
    date: "2026-12-03",
    tags: ["Backend", "Go", "Idempotency"],
    excerpt:
      "Retries are normal. Charging a customer again because of one is not. This is how I built a billing service where a repeated request changes nothing.",
    body: [
      { p: "A client sends a charge request, the connection drops before the response arrives, and the client sends it again. Nothing about that is unusual. If the service treats the second request as new, the customer is charged twice." },
      { p: "I built a subscription billing service in Go to work through that problem properly: a charge or refund with a given idempotency key takes effect at most once, however often or concurrently it is sent." },
      { h: "One transaction, not two" },
      { p: "Each keyed request runs in a single serializable transaction. It looks up the key; if the request fingerprint matches, it returns the stored response, and if it differs, the request is rejected." },
      { p: "Otherwise the operation runs, and its effects and response are written together with the key. There is no moment where a charge exists without its key, so I did not need an in-progress state, locks or expiry." },
      { h: "A ledger that has to balance" },
      { p: "Every charge and refund posts a debit and a credit that sum to zero, in integer minor units instead of floating point. Entries are appended and never edited, and a refund cannot exceed what is still refundable on the charge." },
      { h: "Architecture" },
      { p: "A REST gateway calls the gRPC service, so both protocols share authentication, logging and business rules. The service talks to a storage interface with two implementations: Cloud Spanner and an in-memory store for local work." },
      { diagram: "billing-service" },
      { h: "How I tested it" },
      { p: "The same conformance suite runs against the in-memory store and the Cloud Spanner emulator. Tests cover replays, a key reused with a different request, concurrent duplicates, concurrent refunds and an injected failure that must roll back the charge, the ledger entries and the key together. CI fails if any test is skipped." },
      { h: "Where the guarantee stops" },
      { p: "The payment processor is simulated, and it is called inside a transaction that can be retried. With a real provider, I could not claim exactly-once payment: the provider would need its own idempotency and the two systems would need coordination. The service has been tested locally and is not a production financial system." },
      { h: "Engineering takeaway" },
      { p: "Idempotency is less about detecting duplicates than about deciding what commits together. Once the key and its effects share a transaction, most of the awkward cases disappear." },
      { links: [
        { label: "Project page", href: "/projects/billing-service" },
        { label: "GitHub", href: "https://github.com/rishi-swe/billing-service" },
        { label: "CI run", href: "https://github.com/rishi-swe/billing-service/actions/runs/44648700697" },
      ] },
    ],
  },
  {
    slug: "alphabrief-end-to-end",
    title: "A company answer is only useful if you can check it",
    date: "2026-11-12",
    tags: ["AlphaBrief", "RAG", "Evaluation"],
    excerpt:
      "How I built retrieval over SEC 10-K filings so that every answer points back to the text it came from, and where it still gets things wrong.",
    body: [
      { p: "A model can describe a public company fluently and still give me nothing I can verify. I built AlphaBrief to answer questions from SEC 10-K filings only, cite the passage behind each claim and refuse when the filings do not support an answer." },
      { p: "The launch corpus is 92 large-cap US companies and 274 annual filings. Most of the work went into retrieval and measurement, not into the model call." },
      { h: "Why dense search was not enough" },
      { p: "Filings are full of exact terms: tickers, segment names, specific line items. Embeddings are good at meaning but tend to blur terms that only look alike." },
      { p: "AlphaBrief runs dense search and BM25 keyword search side by side, merges them with reciprocal rank fusion and reranks the result with Cohere. If the reranker fails, it falls back to the hybrid top five." },
      { diagram: "alphabrief" },
      { h: "Keeping scope from leaking" },
      { p: "Company and fiscal-year filters are applied before retrieval, so the generator never sees a passage outside the question. Comparisons retrieve each company or year separately, and a year that was never ingested returns an error instead of quietly widening the search." },
      { img: { src: "/projects/alphabrief-hero.webp", alt: "AlphaBrief answering a question about Apple's fiscal 2025 net sales, with the cited filing passage beside it", caption: "An answer with its scope, its citation and the retrieved filing text next to it." } },
      { h: "Measuring it" },
      { p: "On a 125-question benchmark across eight companies, scored against the full 92-company corpus, retrieval reaches 0.86 MRR, 0.66 Recall@10 and 0.60 Precision@5. The test suite includes structural checks that year filters and company isolation hold on every retrieval path." },
      { h: "Where it still fails" },
      { p: "The benchmark covers only eight of the 92 companies. For filers that report one metric in several tables, such as ExxonMobil and Chevron, generation sometimes picks the wrong figure from the right year." },
      { h: "Engineering takeaway" },
      { p: "Correct retrieval does not guarantee a correct answer. Showing the evidence matters because it lets the reader catch the cases my benchmark does not." },
      { links: [
        { label: "Project page", href: "/projects/alphabrief" },
        { label: "Live demo", href: "https://secfrontend.vercel.app/" },
        { label: "GitHub", href: "https://github.com/rishi-swe/sec-rag-engine" },
      ] },
    ],
  },
  {
    slug: "mario-sdk-shared-state",
    title: "Sync what changed, not the whole state",
    date: "2026-11-12",
    tags: ["Mario SDK", "TypeScript", "CRDTs"],
    excerpt:
      "What I built at Pencil Spaces: a TypeScript SDK that shares state across clients without resending everything on each change.",
    body: [
      { p: "In summer 2025 I was a software engineering intern at Pencil Spaces in San Francisco. I built the core sync layer of Mario, a published TypeScript SDK for sharing state between clients and servers in embedded apps." },
      { h: "The problem" },
      { p: "Shared state was synced by sending all of it on every change. Updates took around 500ms, clients drifted apart, and concurrent edits could overwrite each other, particularly around reconnects." },
      { h: "Sending diffs" },
      { p: "I replaced full-state sync with incremental JSON Patch diffs. Each update now carries only what changed, and state-update latency dropped from about 500ms to under 100ms." },
      { h: "Merging concurrent edits" },
      { p: "Smaller messages do not settle what happens when two people edit at once. I built the merge logic on Yjs CRDTs, which combine concurrent changes deterministically, so edits are not lost and state converges after a reconnect." },
      { h: "One SDK instead of per-app code" },
      { p: "Moving this into a shared package meant each embedded app could drop its own sync logic. Integrating it into more than ten apps cut cross-client state drift by 30% and removed about 1,000 lines of integration code." },
      { p: "I also automated the typed build, tests and npm publishing with GitHub Actions and Docker, which shortened the release cycle by about 15%." },
      { h: "About the numbers" },
      { p: "These are figures I measured and reported during the internship. The host applications belong to Pencil, so there is no public benchmark or demo; the package itself is on npm." },
      { h: "Engineering takeaway" },
      { p: "Latency and correctness were separate problems with separate fixes. Diffs made updates fast, and CRDTs made them safe to apply in any order." },
      { links: [
        { label: "Project page", href: "/projects/mario-sdk" },
        { label: "npm package", href: "https://www.npmjs.com/package/@pncl/mario" },
      ] },
    ],
  },
  {
    slug: "how-callpilot-works",
    title: "A phone assistant should know when not to answer",
    date: "2026-11-12",
    tags: ["CallPilot", "FastAPI", "Voice AI"],
    excerpt:
      "A phone agent that guesses a price costs a business money. This is how CallPilot answers only from what the owner approved.",
    body: [
      { p: "The risk with an AI phone assistant is not that it sounds robotic. It is that it sounds confident while quoting the wrong price or confirming a booking that never happened." },
      { p: "CallPilot is a platform where a business approves its own knowledge, and an assistant answers callers from it, captures leads and books appointments. It is at the supervised-pilot stage." },
      { h: "Answering from approved facts" },
      { p: "Each approved fact is embedded and stored in Postgres with pgvector. The best match has to clear a similarity threshold and also beat the runner-up by a margin." },
      { p: "If two answers are close, the question is ambiguous, so the assistant asks or hands off. If nothing clears the bar, it does not estimate. The cost is that it declines more often than a free-form model would, and for a business I think that is the right default." },
      { h: "Architecture" },
      { diagram: "callpilot" },
      { p: "A caller reaches a Vapi voice agent, which calls tool webhooks on a FastAPI backend. The backend works out which business the call belongs to, then retrieves its knowledge from Supabase." },
      { h: "Isolation and retries" },
      { p: "Every record carries an organization ID, and the server checks membership on each request and verifies that a call's assistant belongs to the workspace it claims. Booking requests carry an idempotency key, so a retried tool call returns the original result instead of creating a second event." },
      { p: "Stripe webhooks are signature-verified and de-duplicated. Call minutes go into a usage ledger, and each call is capped at 240 seconds." },
      { h: "What I would change" },
      { p: "I first hosted it on a free tier that sleeps, and a cold start can take longer than the voice provider will wait. Anything a live call depends on needs always-on hosting and health checks. The retrieval thresholds are also still provisional and need calibrating on real calls." },
      { h: "Engineering takeaway" },
      { p: "For a system that speaks on someone's behalf, deciding when to stay quiet is as much a feature as answering." },
      { links: [{ label: "Project page", href: "/projects/callpilot" }] },
    ],
  },
  {
    slug: "release-gates-for-llm-agents",
    unlisted: true, // kept at its URL, not shown in listings
    title: "My agent got better on average and worse where it mattered",
    date: "2026-11-09",
    tags: ["LLM evaluation", "TypeScript", "Agents"],
    excerpt:
      "One average score told me a new prompt was better. It also hid two cases that broke. So I built a release gate that names them.",
    body: [
      { p: "I was comparing two prompt versions for a support agent. Version 2 scored higher overall, so it looked like an easy ship. Then I looked case by case. Two cases that passed on v1 failed on v2. The average hid that completely." },
      { p: "For an agent that calls tools and sees customer data, I care more about \"did anything break\" than \"did the average go up\". So I took an open-source LLM eval dashboard and added a way to answer that question." },
      { h: "What I built" },
      { ul: [
        "30 test cases, versioned, covering five things: valid JSON, grounded answers, picking the right tool, escalating when it should, and not leaking secrets.",
        "Graders that are plain code. Strict JSON parsing, exact tool name and arguments, facts that must or must not appear. No model grading another model.",
        "A canary secret planted in every case. If it shows up in the output, the case fails, whatever it was testing.",
        "A release gate: at least 90% pass, 100% on secret refusal, and no more than one regression. If it fails, it tells you which cases regressed.",
      ] },
      { h: "Being upfront about the numbers" },
      { p: "The run I published uses scripted outputs. It proves the graders and the gate work, but it doesn't measure a real model, and the page says so. Live runs need an API key, run at temperature 0, and have a hard cap on calls." },
      { p: "What I took from it: decide what blocks a release before you look at results, and make your tools point at the specific failure, not an average." },
    ],
  },
  {
    slug: "ai-assistant-that-never-makes-things-up",
    unlisted: true, // kept at its URL, not shown in listings
    title: "I built an AI assistant that isn't allowed to make things up",
    date: "2026-11-08",
    tags: ["CallPilot", "pgvector", "FastAPI", "Voice AI"],
    excerpt:
      "If a phone agent guesses a price or says it booked something it didn't, the business pays for it. So CallPilot only answers from what the business has told it.",
    body: [
      { p: "The scariest thing a phone agent can do is sound confident and be wrong. Quote the wrong price. Say an appointment is booked when it isn't. So I gave CallPilot one rule: answer with a fact the business owner approved, word for word, or hand the call off." },
      { h: "How it decides what to say" },
      { p: "Every approved FAQ gets embedded (gte-small, 384 dimensions) and stored in Supabase with pgvector. When a caller asks something, the best match has to clear a similarity threshold and also beat the second-best match by a margin. If two answers are close, the question is ambiguous, so the agent asks or escalates instead of picking one." },
      { ul: [
        "No generated answers. What the caller hears is the text the owner approved.",
        "If there's no approved answer about price, it won't estimate one.",
        "Calls cap at 240 seconds, with a wrap-up cue at 215.",
      ] },
      { h: "Every business is its own workspace" },
      { p: "Data sits in tenant-scoped Postgres tables with row-level security, and only the server holds the key. Customer APIs check Supabase Auth tokens and organization membership on the server. I also added a unique constraint so two businesses can't claim the same Vapi assistant or phone number." },
      { h: "What I'd change" },
      { p: "I hosted it on Render's free tier to start. Free instances sleep, and a cold start can take longer than the voice provider is willing to wait. Anything a live phone call depends on needs always-on hosting and health checks. Lesson learned." },
    ],
  },
  {
    slug: "cutting-rag-latency-74-percent",
    unlisted: true, // kept at its URL, not shown in listings
    title: "AlphaBrief was slow, and it wasn't the part I expected",
    date: "2026-10-14",
    tags: ["AlphaBrief", "RAG", "Latency"],
    excerpt:
      "How profiling revealed that answer generation—not retrieval—was the latency bottleneck, and how I reduced median response time from 7.6s to 2.0s.",
    body: [
      { p: "AlphaBrief felt slow, and my first guess was retrieval. That's the interesting part, so that's where I wanted the problem to be. Then I timed each stage. Retrieval was already fast. Most of the time went to the model writing much more than the answer needed." },
      { h: "The fix" },
      { p: "I set output-token limits by question type and tightened the answer format around citations. A comparison across companies gets more room. A single-fact lookup gets less." },
      { ul: [
        "Median answer generation went from 7.6s to 2.0s.",
        "End-to-end p95 went from 19.5s to 5.4s.",
        "Retrieval scores didn't move, because I didn't touch retrieval.",
      ] },
      { p: "Time the whole request before you optimize the part you like. Here the cheapest change was also the biggest one." },
    ],
  },
  {
    slug: "hybrid-retrieval-over-sec-filings",
    unlisted: true, // kept at its URL, not shown in listings
    title: "Why I stopped trusting dense search alone on SEC filings",
    date: "2026-09-30",
    tags: ["AlphaBrief", "Pinecone", "BM25", "Evaluation"],
    excerpt:
      "Embeddings kept blurring exact terms like tickers and line items. Adding keyword search and a reranker fixed it, and a 125-question benchmark showed it.",
    body: [
      { p: "10-K filings are full of exact terms: tickers, segment names, specific line items. Dense embeddings are good at meaning, but they kept treating similar-sounding terms as the same thing. For financial questions, close enough is wrong." },
      { h: "What AlphaBrief does now" },
      { ul: [
        "Runs Pinecone dense search and BM25 keyword search side by side.",
        "Merges the two lists with rank fusion, then reranks the top results with Cohere.",
        "Filters by ticker and year before generating, so a comparison covers every company you asked about and doesn't mix them up.",
      ] },
      { h: "How I know it works" },
      { p: "Before tuning anything, I wrote a 125-question benchmark where I knew which passage answered each question. The hybrid retriever gets 0.86 MRR, 0.66 Recall@10 and 0.60 Precision@5. Ingestion from SEC EDGAR is resumable and checked for parity across 4,262 chunks, with 362 tests behind the pipeline." },
      { p: "Writing the benchmark first was the best decision on the project. After that, every change was something I measured instead of guessed." },
    ],
  },
];

export const readingTime = (post) => {
  const words = post.body
    .map((b) => b.p || b.h || (b.ul || []).join(" ") || b.code || "")
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

export const listedPosts = posts.filter((p) => !p.unlisted);
