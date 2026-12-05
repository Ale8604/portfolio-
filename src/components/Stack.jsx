import { skillGroups } from "../data/profile.js";

export default function Stack() {
  return (
    <section id="stack" className="section section--alt">
      <div className="wrap">
        <header className="section__head">
          <h2>Herramientas con las que trabajo</h2>
          <p>
            Empecé en 2022 maquetando páginas y haciendo juegos en JavaScript. Hoy uso estas
            herramientas en tiendas en producción, sistemas internos y automatización en AWS.
          </p>
        </header>
        <div className="stack__grid">
          {skillGroups.map((g) => (
            <div key={g.title} className="panel stack__group">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map(({ name, icon: Icon, color }) => (
                  <li key={name}>
                    <span className="stack__icon" style={{ "--brand": color }}>
                      <Icon aria-hidden="true" />
                    </span>
                    {name}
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
