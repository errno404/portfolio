/* Subscription Billing Service. Every statement is taken from github.com/rishi-swe/billing-service. */
const REPO = "https://github.com/rishi-swe/billing-service";
const CI = `${REPO}/actions/runs/44648700697`;

export const billingProject = {
  id: "billing-service",
  cats: ["Backend"],
  year: "2026",
  name: "Subscription Billing Service",
  tagline: "Idempotent billing with a consistent ledger",
  category: "Backend Engineering · Transactional Systems",
  status: "Open source · Tested locally",
  period: "Nov 2026",
  headline: { value: "Go", label: "idempotent billing" },
  oneLine: "An idempotent subscription billing service that prevents duplicate transaction records under retries and maintains a consistent financial ledger.",
  why: "Retries are unavoidable in distributed systems, but repeating a billing request should not create another charge. I built this service to explore transactional idempotency, financial consistency and reliable API design.",
  highlights: [
    { area: "Transactional idempotency", text: "Uses request fingerprints and idempotency keys to replay completed operations, storing the operation's database effects and response in one transaction." },
    { area: "Ledger consistency", text: "Records balanced debit and credit entries for charges and refunds, using integer minor units rather than floating-point monetary values." },
    { area: "Backend architecture", text: "Exposes gRPC and REST APIs through a shared service layer, with Cloud Spanner storage and integration tests against the Spanner emulator." },
  ],
  architecture: "The REST gateway calls the gRPC service, which handles validation, idempotency and domain rules through a shared storage interface. Charges, ledger entries and idempotency records commit within the same database transaction. The service supports Cloud Spanner and an in-memory implementation for local testing.",
  diagram: {
    nodes: [
      { id: "client", x: 10, y: 132, label: "REST client", sub: "or gRPC directly", tone: "edge" },
      { id: "gateway", x: 190, y: 132, label: "REST gateway", sub: "calls gRPC", tone: "edge" },
      { id: "service", x: 380, y: 132, label: "gRPC service", sub: "rules, idempotency", tone: "core" },
      { id: "store", x: 570, y: 132, label: "Store interface", sub: "one transaction", tone: "core" },
      { id: "spanner", x: 750, y: 48, label: "Cloud Spanner", sub: "emulator in CI", tone: "store" },
      { id: "memory", x: 750, y: 216, label: "In-memory", sub: "local testing", tone: "store" },
    ],
    edges: [["client", "gateway"], ["gateway", "service"], ["service", "store"], ["store", "spanner"], ["store", "memory"]],
  },
  resultsTitle: "Engineering verification",
  linksTitle: "Source and CI",
  results: [
    ["Repeated requests", "The same idempotency key replays the stored response"],
    ["Conflicting payloads", "Reusing a key for a different request is rejected"],
    ["Concurrent duplicates", "Parallel copies of one charge produce a single charge"],
    ["Concurrent refunds", "Refunds cannot exceed the original charge"],
    ["Subscription states", "State transitions are tested directly"],
    ["Atomicity", "An injected failure rolls back the charge, ledger entries and key together"],
    ["Storage conformance", "One suite runs on both the in-memory store and the Cloud Spanner emulator"],
  ],
  note: "The payment processor is simulated. This demonstrates the transactional correctness of stored billing operations, not movement of customer money or exactly-once external payments: the processor is called inside a retryable transaction, so a real provider would need additional coordination and its own idempotency. It is not a production financial platform.",
  techGroups: [
    { label: "Language and APIs", items: ["Go", "gRPC", "Protocol Buffers"] },
    { label: "Storage and build", items: ["Cloud Spanner", "Docker", "GitHub Actions"] },
  ],
  stack: ["Go", "gRPC", "Cloud Spanner", "Protocol Buffers", "Docker"],
  links: [{ label: "GitHub", href: REPO }, { label: "CI run", href: CI }],
  images: [],
  article: "billing-same-request-twice",
  card: {
    category: "Backend Engineering · Transactional Systems",
    title: "Subscription Billing Service",
    desc: "An idempotent subscription billing service that prevents duplicate transaction records under retries and maintains a consistent financial ledger.",
    metric: "Tested against the Cloud Spanner emulator in CI",
    tech: "Go · gRPC · Cloud Spanner · Protobuf · Docker",
    links: [{ label: "GitHub", href: REPO }, { label: "CI run", href: CI }],
  },
};
