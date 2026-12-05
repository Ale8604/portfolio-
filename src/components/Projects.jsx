import { projects } from "../data/projects.js";
import ProjectLinks from "./ProjectLinks.jsx";

const principales = ["sotech-group", "blabla-store"];
const ids = ["web-3d", "click-tech", "terralicores", "cine-juntos"];

function Shot({ p }) {
  if (p.image) {
    return (
      <div className="shot">
        <img src={p.image} alt={`Pantalla de ${p.title}`} loading="lazy" width="1600" height="900" />
      </div>
    );
  }
  return (
    <div className="shot shot--code" aria-hidden="true">
      <span className="shot__file">{p.file}</span>
      <pre>{p.code}</pre>
    </div>
  );
}

export default function Projects() {
  const leads = principales.map((id) => projects.find((p) => p.id === id));
  const rest = ids.map((id) => projects.find((p) => p.id === id));
  return (
    <section id="proyectos" className="section" style={{ "--h": 3 }}>
      <div className="wrap">
        <header className="section__head">
          <h2>Productos, tiendas y sistemas en producción</h2>
          <p>Aplicaciones completas: interfaz, API, base de datos y panel de administración, usadas a diario por sus dueños.</p>
        </header>

        {leads.map((lead, i) => (
          <article key={lead.id} className={`work work--lead${i % 2 ? " work--lead-rev" : ""}`}>
            <Shot p={lead} />
            <div className="work__body">
              <p className="work__meta">{lead.year} · {lead.stack.slice(0, 4).join(", ")}</p>
              <h3>{lead.title}</h3>
              <p>{lead.summary}</p>
              <ul className="ticks">
                {lead.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <ProjectLinks p={lead} />
            </div>
          </article>
        ))}

        <div className="work__grid work__grid--2">
          {rest.map((p) => (
            <article key={p.id} className="work">
              <Shot p={p} />
              <div className="work__body">
                <p className="work__meta">{p.year} · {p.stack.slice(0, 3).join(", ")}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ProjectLinks p={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
