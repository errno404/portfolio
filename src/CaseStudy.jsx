// A short case-study layout for a project page, built from the same classes as the standard detail view.
import { ArrowUpRight } from "lucide-react";
import Diagram from "./Diagram.jsx";
import Figure from "./Figure.jsx";

const Metrics = ({ items }) => (
  <div className="metrics">
    {items.map((m) => (
      <div className="metric" key={m.l}>
        <div className="metric-v">{m.v}</div>
        <div className="metric-l">{m.l}</div>
      </div>
    ))}
  </div>
);

const External = ({ href, children }) => (
  <a className="btn btn-small" href={href} target="_blank" rel="noreferrer">
    {children} <ArrowUpRight size={14} aria-hidden="true" />
  </a>
);

export default function CaseStudy({ item }) {
  const x = item.experiment;
  return (
    <article className="detail">
      <header className="detail-head case-head">
        <div className="detail-titles">
          <p className="eyebrow">{item.category}</p>
          <h3>{item.name}</h3>
          <p className="detail-sub">{item.oneLine}</p>
        </div>
        <div className="detail-tags">
          <span className="chip chip-status">{item.status}</span>
          <span className="chip">{item.period}</span>
        </div>
      </header>
      <div className="links case-links">
        {item.links.map((l) => (
          <External key={l.href} href={l.href}>{l.label}</External>
        ))}
      </div>
      <Metrics items={item.metrics} />
      <Figure {...item.hero} />

      <section className="block">
        <h4>The problem</h4>
        <p className="detail-summary">{item.problem}</p>
      </section>

      <section className="block">
        <h4>Engineering highlights</h4>
        <ul className="highlights">
          {item.highlights.map((h) => (
            <li key={h.area}>
              <strong>{h.area}:</strong> {h.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h4>Architecture</h4>
        <p className="detail-summary">{item.architecture}</p>
        <div className="diagram-scroll case-diagram">
          <Diagram {...item.diagram} label="The engineer starts a run; the runner calls the agent adapter and the evaluator, then saves each trial to SQLite" />
        </div>
      </section>

      <section className="block case-experiment">
        <h4>Experimental findings</h4>
        <Metrics items={x.rates} />
        {x.text.map((t) => (
          <p key={t} className="detail-summary">{t}</p>
        ))}
        <Figure {...x.image} />
      </section>

      <section className="block">
        <h4>Try the application</h4>
        <p className="detail-summary">{item.tryIt}</p>
      </section>

      <section className="block">
        <h4>Technology and resources</h4>
        <ul className="tags">
          {item.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="links case-resources">
          <a className="btn btn-small btn-primary" href={`/blog/${item.article}`}>Read the engineering article</a>
          <External href={x.report}>Experiment report</External>
        </div>
      </section>
    </article>
  );
}
