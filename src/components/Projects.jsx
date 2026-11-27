import { useState } from "react";
import { FiArrowUpRight, FiGithub, FiLock } from "react-icons/fi";
import { projects, categories } from "../data/projects.js";

/* ---------- resaltado de código muy simple (solo para las portadas) ---------- */
const TOKEN =
  /(\/\/.*|`[^`]*`|"[^"]*"|'[^']*')|\b(export|function|const|let|await|async|return|if|throw|new|module|resource|source)\b|\b(\d+)\b/g;

function highlight(code) {
  const out = [];
  let last = 0, m, k = 0;
  while ((m = TOKEN.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const cls = m[1] ? (m[1].startsWith("//") ? "c-com" : "c-str") : m[2] ? "c-key" : "c-num";
    out.push(<span key={k++} className={cls}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

function Links({ p }) {
  return (
    <div className="project__links">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer" className="link-pill link-pill--solid">
          Ver en vivo <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer" className="link-pill">
          <FiGithub aria-hidden="true" /> Código
        </a>
      )}
      {p.private && !p.repo && (
        <span className="link-pill link-pill--muted">
          <FiLock aria-hidden="true" /> Repo privado
        </span>
      )}
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function Cover({ p }) {
  if (p.image) {
    return (
      <div className="cover cover--image">
        <div className="browser">
          <div className="window__bar">
            <span /><span /><span />
            <p>{p.demo ? p.demo.replace(/^https?:\/\//, "") : p.id}</p>
          </div>
          <img src={p.image} alt={`Captura de ${p.title}`} loading="lazy" />
        </div>
      </div>
    );
  }
  if (p.flow) {
    return (
      <div className="cover cover--flow" aria-hidden="true">
        <ol className="flow">
          {p.flow.map((step, i) => (
            <li key={step} style={{ "--i": i }}>
              <span className="flow__n">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <div className="cover cover--code" aria-hidden="true">
      <div className="editor">
        <div className="window__bar">
          <span /><span /><span />
          <p>{p.file}</p>
        </div>
        <pre>{highlight(p.code || "")}</pre>
      </div>
    </div>
  );
}

function FeaturedCard({ p, wide }) {
  return (
    <article className={`card spot project ${wide ? "project--wide" : ""} reveal`}>
      <Cover p={p} />
      <div className="project__body">
        <div className="project__meta">
          <span className={`chip chip--${p.category}`}>
            {p.category === "cloud" ? "Cloud & DevOps" : "Full-Stack"}
          </span>
          <span>{p.year}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        {p.highlights && (
          <ul className="project__highlights">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}
        <Tags items={p.stack} />
        <Links p={p} />
      </div>
    </article>
  );
}

function EarlyCard({ p }) {
  return (
    <article className="card spot early reveal">
      {p.image && <img className="early__shot" src={p.image} alt={`Captura de ${p.title}`} loading="lazy" />}
      {!p.image && (
        <div className="early__shot early__shot--empty" aria-hidden="true">
          <span>{p.title}</span>
        </div>
      )}
      <div className="early__body">
        <div className="project__meta"><span>{p.year}</span></div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <Tags items={p.stack} />
        <Links p={p} />
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("todos");
  const visible = projects.filter((p) => filter === "todos" || p.category === filter);
  const featured = visible.filter((p) => p.category !== "inicios");
  const early = visible.filter((p) => p.category === "inicios");

  return (
    <section id="proyectos" className="section">
      <div className="container">
        <header className="section__head section__head--row">
          <div>
            <p className="section__kicker reveal">02 — Proyectos</p>
            <h2 className="section__title reveal">
              Lo que he construido. <span className="muted">Y sigue en pie.</span>
            </h2>
          </div>
          <div className="filters reveal" role="group" aria-label="Filtrar proyectos">
            {categories.map((c) => (
              <button
                key={c.id}
                className={filter === c.id ? "is-active" : ""}
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </header>

        {featured.length > 0 && (
          <div className="projects__grid">
            {featured.map((p, i) => (
              <FeaturedCard key={p.id} p={p} wide={i === 0 && !!p.image} />
            ))}
          </div>
        )}

        {early.length > 0 && (
          <>
            {filter === "todos" && (
              <div className="projects__divider reveal">
                <span>Primeros proyectos</span>
                <span className="muted">2022 — 2023</span>
              </div>
            )}
            <div className="early__grid">
              {early.map((p) => <EarlyCard key={p.id} p={p} />)}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
