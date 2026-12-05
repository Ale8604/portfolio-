import { projects } from "../data/projects.js";
import ProjectLinks from "./ProjectLinks.jsx";

export default function Early() {
  const early = projects.filter((p) => p.category === "inicios");
  return (
    <section id="inicios" className="section">
      <div className="wrap">
        <header className="section__head">
          <h2>Primeros proyectos, de 2022 a 2023</h2>
          <p>Maquetación, JavaScript puro y los primeros proyectos en React, varios hechos en equipo.</p>
        </header>
        <div className="early__grid">
          {early.map((p) => (
            <article key={p.id} className="early">
              <div className="early__shot">
                <img src={p.image} alt={`Pantalla de ${p.title}`} loading="lazy" width="800" height="450" />
              </div>
              <h3>{p.title} <span>{p.year}</span></h3>
              <ProjectLinks p={p} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
