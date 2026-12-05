import { projects } from "../data/projects.js";
import ProjectLinks from "./ProjectLinks.jsx";

const ids = ["aws-dr", "alsot", "terraform-aws"];

function Steps({ p }) {
  if (p.flow) {
    return (
      <ol className="steps" aria-label={`Pasos de ${p.title}`}>
        {p.flow.map((s, i) => (
          <li key={s} style={{ "--i": i }}><span>{i + 1}</span>{s}</li>
        ))}
      </ol>
    );
  }
  return (
    <div className="shot shot--code shot--small" aria-hidden="true">
      <span className="shot__file">{p.file}</span>
      <pre>{p.code}</pre>
    </div>
  );
}

export default function Cloud() {
  const list = ids.map((id) => projects.find((p) => p.id === id));
  return (
    <section id="cloud" className="section section--alt">
      <div className="wrap">
        <header className="section__head">
          <h2>Infraestructura y automatización en AWS</h2>
          <p>Recuperación ante desastres entre regiones, redes definidas con Terraform y tareas que se ejecutan solas.</p>
        </header>
        <div className="cloud__grid">
          {list.map((p) => (
            <article key={p.id} className="panel">
              <Steps p={p} />
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="work__meta">{p.stack.join(", ")}</p>
              <ProjectLinks p={p} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
