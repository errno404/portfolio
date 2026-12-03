import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Sun,
  Moon,
  ArrowLeft,
  FileText,
  Download,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import Diagram from "./Diagram.jsx";
import Figure from "./Figure.jsx";
import CaseStudy from "./CaseStudy.jsx";
import { GitHubMark, LinkedInMark } from "./Brand.jsx";
import About from "./About.jsx";
import { Console, Detail, CoLogo } from "./Dashboard.jsx";
import { ProjectCard, ProjectsSection } from "./Projects.jsx";
import { StackTiles, ExpertiseRows } from "./Stack.jsx";
import { NeuralPortrait, CommandPalette, PaletteButton, Terminal, ReadingProgress, CursorGlow, useAmbient } from "./Interactive.jsx";
import { person, stats, projects, work, skills, education, featured, categories } from "./data.js";
import { skillGroups, homeExperience } from "./content.js";
import { posts, listedPosts } from "./blog.js";

function useCountUp(target, decimals = 0, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val.toFixed(decimals);
}

function Stat({ s }) {
  const n = useCountUp(s.value, s.decimals || 0);
  return (
    <div className={`stat stat-${s.tone}`}>
      <div className="stat-value">
        {s.prefix}
        {n}
        {s.suffix}
      </div>
      <div className="stat-label">{s.label}</div>
    </div>
  );
}

const gmailUrl = (to, subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const mailtoUrl = (to, subject, body) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

function CopyEmail({ text, label = "Copy email" }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {} t.remove();
    }
    setDone(true); setTimeout(() => setDone(false), 2000);
  };
  return <button type="button" className="btn btn-small" onClick={copy}>{done ? "Copied" : label}</button>;
}

const PATH = window.location.pathname.replace(/\/+$/, "") || "/";

function Nav() {
  const links = [
    ["Home", "/"],
    ["Projects", "/projects"],
    ["Experience", "/experience"],
    ["About", "/about"],
    ["Blog", "/blog"],
    ["Resume", "/resume"],
    ["Contact", "/contact"],
  ];
  const active = (h) => (h === "/" ? PATH === "/" : PATH.startsWith(h));
  const [open, setOpen] = useState(false);
  // Scroll lock while the menu is open. iOS Safari ignores overflow:hidden on <body>, so pin the body in place
  // (position: fixed at the current offset), make the page behind the menu inert, and restore the scroll on close.
  useEffect(() => {
    if (!open) return;
    const y = window.scrollY;
    const body = document.body;
    const prev = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    const behind = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean);
    behind.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [open]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    window.addEventListener("popstate", close);
    return () => { window.removeEventListener("hashchange", close); window.removeEventListener("popstate", close); };
  }, []);
  return (
    <header className="nav">
      <a className="nav-brand" href="/">
        <span className="nav-dot" aria-hidden="true" />
        Rishi
      </a>
      <div className="nav-right nav-full">
        <nav aria-label="Main" className="nav-links">
          {links.map(([l, h]) => (
            <span key={h} className="nav-item">
              <a href={h} className={active(h) ? "on" : undefined} aria-current={active(h) ? "page" : undefined}>
                {l}
              </a>
              {h === "/about" && PATH.startsWith("/about") && (
                <span className="nav-sub">
                  <a href="#skills">Skills</a>
                  <a href="#education">Education and awards</a>
                </span>
              )}
            </span>
          ))}
        </nav>
        <div className="nav-side-foot">
          <div className="nav-social">
            <a href={person.github} target="_blank" rel="noreferrer"><GitHubMark size={16} /> GitHub</a>
            <a href={person.linkedin} target="_blank" rel="noreferrer"><LinkedInMark size={16} /> LinkedIn</a>
            <a href={"mailto:" + person.email}><Mail size={16} aria-hidden="true" /> Email</a>
          </div>
          <div className="nav-tools">
            <ThemeButton />
            <PaletteButton />
          </div>
        </div>
      </div>
      <div className="nav-mobile">
        <ThemeButton />
        <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <Menu size={20} aria-hidden="true" />
        </button>
      </div>
      <div className={"drawer-scrim" + (open ? " open" : "")} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={"drawer" + (open ? " open" : "")} aria-label="Menu" aria-hidden={!open}>
        <div className="drawer-head">
          <span className="drawer-brand">R.</span>
          <button className="menu-btn" onClick={() => setOpen(false)} aria-label="Close menu" tabIndex={open ? 0 : -1}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="drawer-links" aria-label="Pages">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className={active(h) ? "on" : undefined} aria-current={active(h) ? "page" : undefined} tabIndex={open ? 0 : -1}>
              {l}
            </a>
          ))}
        </nav>
        <div className="drawer-foot">
          <a href={person.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}><GitHubMark size={16} /> GitHub</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}><LinkedInMark size={16} /> LinkedIn</a>
          <a href={"mailto:" + person.email} tabIndex={open ? 0 : -1}><Mail size={16} aria-hidden="true" /> Email</a>
        </div>
      </aside>
    </header>
  );
}

function ThemeButton() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button className="theme-btn" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
    </button>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="status">
          <span className="pulse" aria-hidden="true" />
          Open to new roles and collabs. Say hi!
        </p>
        <h1>
          Hi, I'm Rishi
        </h1>
        <p className="hero-lede">
          Software engineer building AI applications and production software.
        </p>
        <p className="hero-sub">
          I'm a Computer Science graduate from Stony Brook University, specializing in AI and Data Science. I build AI
          systems, backend infrastructure, and software that solves real business problems.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="/projects">
            View projects
          </a>
          <a className="btn" href="/resume">
            <FileText size={16} aria-hidden="true" /> View résumé
          </a>
        </div>
        <p className="hero-meta">
          <MapPin size={14} aria-hidden="true" /> {person.location}
        </p>
      </div>
      <figure className="portrait">
        <div className="portrait-frame">
          <NeuralPortrait />
        </div>
        <figcaption>
          <strong>{person.name}</strong>
          <span>B.S. in Computer Science, specialized in AI and Data Science · Stony Brook University, New York · 2022 – 2026</span>
        </figcaption>
      </figure>
    </section>
  );
}

function Toolbox() {
  return (
    <section className="toolbox" id="toolbox" aria-labelledby="toolbox-title">
      <div className="section-head">
        <h2 id="toolbox-title">Toolbox</h2>
        <p>What I reach for, grouped by the job it does.</p>
      </div>
      <div className="skill-grid">
        {skills.map((g) => (
          <div className="skill-card" key={g.group}>
            <h3>{g.group}</h3>
            <ul className="tags">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="skill-card edu">
          <h3>
            <GraduationCap size={16} aria-hidden="true" /> Education
          </h3>
          <p className="edu-school">{education.school}</p>
          <p>{education.degree}</p>
          <p className="edu-meta">
            {education.grad}. GPA {education.gpa}.
          </p>
          <ul className="tags">
            {education.awards.map((a) => (
              <li key={a.name}>{a.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Say hi. I actually reply.</h2>
      <p>Always down to collaborate, whether it's a role, a side project, or just swapping ideas. Reach out anytime.</p>
      <a className="btn btn-primary btn-big" href={`mailto:${person.email}`}>
        <Mail size={18} aria-hidden="true" /> {person.email}
      </a>
      <div className="mail-alt">
        <a className="btn btn-small" href={gmailUrl(person.email, "Hello from your portfolio", "")} target="_blank" rel="noreferrer">Open in Gmail</a>
        <CopyEmail text={person.email} />
      </div>
      <div className="contact-links contact-links-small">
        <a href={person.linkedin} target="_blank" rel="noreferrer">
          <LinkedInMark size={16} /> LinkedIn
        </a>
        <a href={person.github} target="_blank" rel="noreferrer">
          <GitHubMark size={16} /> GitHub
        </a>
        <a href={`tel:${person.phone.replace(/\D/g, "")}`}>
          <Phone size={16} aria-hidden="true" /> {person.phone}
        </a>
        <a href={person.resume} download="Rishi Resume.pdf">
          <Download size={16} aria-hidden="true" /> Résumé (PDF)
        </a>
      </div>
    </section>
  );
}

function PageHead({ label, title, children }) {
  return (
    <header className="page-head">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      {children && <p className="hero-sub">{children}</p>}
    </header>
  );
}

function HomePage() {
  const picks = featured.map((id) => projects.find((p) => p.id === id));
  return (
    <>
      <Hero />
      <section className="about-section" aria-labelledby="sel-title">
        <div className="row-head">
          <div>
            <h2 id="sel-title">Featured projects</h2>
            <p className="section-lede">Selected work in applied AI, backend engineering, and real-time systems.</p>
          </div>
          <a className="see-all" href="/projects">
            See all projects <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="pgrid pgrid-3">
          {picks.map((p) => (
            <ProjectCard key={p.id} p={p} compact />
          ))}
        </div>
      </section>
      <section className="about-section" aria-labelledby="xp-home-title">
        <div className="row-head">
          <div>
            <h2 id="xp-home-title">Where I've worked</h2>
            <p className="section-lede">Software engineering experience across production applications, backend systems, and machine learning.</p>
          </div>
          <a className="see-all" href="/experience">
            Full experience <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className="xp-home">
          {homeExperience.map((w) => (
            <li key={w.id}>
              <div className="xp-home-co">
                <CoLogo item={{ ...w, ...work.find((x) => x.id === w.id) }} size={40} />
                <div>
                <h3>{w.company}</h3>
                <p className="xp-home-role">{w.role}</p>
                <p className="xp-home-date">{w.place} · {w.dates}</p>
                </div>
              </div>
              <p className="xp-home-line">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="about-section" aria-labelledby="exp-skills-title">
        <p className="eyebrow">Technical expertise</p>
        <h2 id="exp-skills-title">What I work with</h2>
        <ExpertiseRows />
      </section>
      <section className="about-section" aria-labelledby="latest-title">
        <div className="row-head">
          <div>
            <h2 id="latest-title">Latest notes</h2>
          </div>
          <a className="see-all" href="/blog">
            All posts <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <PostList list={listedPosts.slice(0, 2)} />
      </section>
      <section className="about-section beyond" aria-labelledby="otc-title">
        <h2 id="otc-title">Beyond engineering</h2>
        <p className="otc-text">
          I'm into music, mostly rap, country and house. I like hiking, lifting and catching live music, and I'm a big
          foodie. Always happy to swap recommendations.
        </p>
        <p className="beyond-links">Rap, country &amp; house · Live music · Hiking · Lifting · Foodie</p>
      </section>
      <Contact />
    </>
  );
}

function ExperiencePage() {
  return (
    <>
      <PageHead label="Experience" title="Work experience">
        Where I've worked and what I did there.
      </PageHead>
      <section className="exp-stack">
        {work.map((w) => (
          <Detail key={w.id} item={w} kind="work" />
        ))}
      </section>
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <PageHead label="Projects" title="Projects">
        AI applications, backend systems, and software I've engineered.
      </PageHead>
      <section className="about-section" aria-label="All projects">
        <ProjectsSection />
      </section>
    </>
  );
}

function ProjectPage({ id }) {
  const p = projects.find((x) => x.id === id);
  if (!p)
    return (
      <PageHead label="Projects" title="Project not available">
        This project is no longer part of the portfolio. <a href="/projects">See all projects</a>
      </PageHead>
    );
  return (
    <div className="page-narrow">
      <a className="back" href="/projects">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </a>
      {p.caseStudy ? <CaseStudy item={p} /> : <Detail item={p} kind="projects" />}
    </div>
  );
}

function PostList({ list }) {
  return (
    <ol className="post-list">
      {list.map((post) => (
        <li key={post.slug} className="post-item">
          <h3>
            <a href={`/blog/${post.slug}`}>{post.title}</a>
          </h3>
          <p className="post-meta">
            <time dateTime={post.date}>{new Date(post.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
          </p>
          <p className="post-ex">{post.excerpt}</p>
          <ul className="tags">
            {post.tags.slice(0, 2).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function BlogPage() {
  return (
    <div className="page-narrow">
      <PageHead label="Writing" title="Engineering notes">
        Technical decisions, performance improvements, and lessons from systems I've built.
      </PageHead>
      <PostList list={listedPosts} />
    </div>
  );
}

function PostPage({ slug }) {
  const post = posts.find((x) => x.slug === slug);
  if (!post) return <NotFound />;
  return (
    <article className="page-narrow post">
      <ReadingProgress />
      <a className="back" href="/blog">
        <ArrowLeft size={16} aria-hidden="true" /> All posts
      </a>
      <header className="page-head">
        <p className="post-meta">
          <time dateTime={post.date}>{new Date(post.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
        </p>
        <h1>{post.title}</h1>
        <ul className="tags">
          {post.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </header>
      <div className="post-body">
        {post.body.map((b, i) =>
          b.h ? (
            <h2 key={i}>{b.h}</h2>
          ) : b.ul ? (
            <ul key={i} className="bullets">
              {b.ul.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : b.diagram ? (
            <div key={i} className="diagram-scroll post-diagram">
              <Diagram {...projects.find((x) => x.id === b.diagram).diagram} label={`Architecture of ${b.diagram}`} />
            </div>
          ) : b.img ? (
            <Figure key={i} {...b.img} />
          ) : b.links ? (
            <div key={i} className="links">
              {b.links.map((l) => (
                <a key={l.href} className="btn btn-small" href={l.href} {...(l.href.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer" })}>
                  {l.label}
                </a>
              ))}
            </div>
          ) : b.code ? (
            <pre key={i}>
              <code>{b.code}</code>
            </pre>
          ) : (
            <p key={i}>{b.p}</p>
          )
        )}
      </div>
    </article>
  );
}

function ResumePage() {
  return (
    <>
      <PageHead label="Resume" title="Résumé">
        View it here or download the PDF.
      </PageHead>
      <div className="hero-cta resume-cta">
        <a className="btn btn-primary" href={person.resume} download="Rishi Resume.pdf">
          <Download size={16} aria-hidden="true" /> Download PDF
        </a>
        <a className="btn" href={person.resume} target="_blank" rel="noreferrer">
          Open in new tab <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="resume-frame">
        <iframe src={`${person.resume}#view=FitH`} title="Rishi résumé (PDF)" />
      </div>
    </>
  );
}

function MailForm({ title, intro, fields, subject }) {
  const [vals, setVals] = useState({});
  const [msgLen, setMsgLen] = useState(0);
  const [ready, setReady] = useState(false);
  const body = fields.map((f) => `${f.label}: ${vals[f.name] || ""}`).join("\n");
  const submit = (e) => {
    e.preventDefault();
    setReady(true);
  };
  return (
    <form className="mail-form" onSubmit={submit}>
      <h2>{title}</h2>
      <p className="hero-sub">{intro}</p>
      {fields.map((f) => (
        <label key={f.name}>
          <span>{f.label}</span>
          {f.area ? (
            <>
              <textarea
                name={f.name}
                required={f.required}
                maxLength={2000}
                rows={5}
                onChange={(e) => {
                  setVals((v) => ({ ...v, [f.name]: e.target.value }));
                  setMsgLen(e.target.value.length);
                }}
              />
              <small>{msgLen} / 2000</small>
            </>
          ) : (
            <input
              name={f.name}
              type={f.type || "text"}
              required={f.required}
              onChange={(e) => setVals((v) => ({ ...v, [f.name]: e.target.value }))}
            />
          )}
        </label>
      ))}
      <button className="btn btn-primary" type="submit">
        <Mail size={16} aria-hidden="true" /> Send my message
      </button>
      {ready && (
        <div className="send-options" role="status">
          <p>Your message is ready. Pick how to send it:</p>
          <div className="send-row">
            <a className="btn btn-small btn-primary" href={gmailUrl(person.email, subject, body)} target="_blank" rel="noreferrer">Send with Gmail</a>
            <a className="btn btn-small" href={mailtoUrl(person.email, subject, body)}>Default mail app</a>
            <CopyEmail text={`To: ${person.email}\nSubject: ${subject}\n\n${body}`} label="Copy message" />
          </div>
        </div>
      )}
    </form>
  );
}

function ContactPage() {
  return (
    <>
      <PageHead label="Contact" title="Let's talk.">
        I'm open to new roles, collabs and good conversations. Referrals, interviews and project questions are all welcome.
      </PageHead>
      <div className="contact-grid">
        <MailForm
          title="Get in touch"
          intro="Write your note, then choose Gmail, your mail app, or copy it."
          subject="Hello from your portfolio"
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "message", label: "Message", area: true, required: true },
          ]}
        />
        <MailForm
          title="Refer me"
          intro="Know a team that's hiring? I'd be grateful."
          subject="Referral for Rishi"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Your email", type: "email", required: true },
            { name: "company", label: "Company", required: true },
            { name: "role", label: "Role" },
            { name: "details", label: "Details", area: true },
          ]}
        />
      </div>
      <Contact />
    </>
  );
}

function NotFound() {
  return (
    <PageHead label="404" title="Page not found">
      <a href="/">Go home</a>
    </PageHead>
  );
}

export default function App() {
  useAmbient(PATH);
  let page;
  const [, seg, sub] = PATH.split("/");
  if (PATH === "/") page = <HomePage />;
  else if (seg === "about") page = (<><About /><Contact /></>);
  else if (seg === "experience") page = <ExperiencePage />;
  else if (seg === "projects") page = sub ? <ProjectPage id={sub} /> : <ProjectsPage />;
  else if (seg === "blog") page = sub ? <PostPage slug={sub} /> : <BlogPage />;
  else if (seg === "resume") page = <ResumePage />;
  else if (seg === "contact") page = <ContactPage />;
  else page = <NotFound />;
  return (
    <>
      <CursorGlow />
      <Nav />
      <CommandPalette />
      <main key={PATH}>{page}</main>
      <footer className="footer">© {new Date().getFullYear()} Rishi. Built with React and Vite.</footer>
    </>
  );
}
