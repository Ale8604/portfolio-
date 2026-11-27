import { skillGroups } from "../data/profile.js";

export default function Stack() {
  return (
    <section id="stack" className="section section--alt">
      <div className="container">
        <header className="section__head">
          <p className="section__kicker reveal">03 — Stack</p>
          <h2 className="section__title reveal">
            Herramientas con las que trabajo. <span className="muted">Todos los días.</span>
          </h2>
        </header>

        <div className="stack">
          {skillGroups.map((g) => (
            <div key={g.title} className="card spot stack__group reveal">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map(({ name, icon: Icon, color }) => (
                  <li key={name} className="tech" style={{ "--brand": color }}>
                    <span className="tech__logo">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="tech__name">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
