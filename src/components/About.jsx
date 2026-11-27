import { FiLayers, FiCloud, FiZap, FiTrendingUp } from "react-icons/fi";

const pillars = [
  {
    icon: FiLayers,
    title: "Producto completo",
    text: "Interfaz, API, base de datos y panel de administración. Tiendas y sistemas internos que se usan todos los días.",
  },
  {
    icon: FiCloud,
    title: "Infraestructura como código",
    text: "Redes, servidores y recuperación ante desastres en AWS, definidos con Terraform y repetibles.",
  },
  {
    icon: FiZap,
    title: "Automatización",
    text: "Step Functions, Lambdas, tareas programadas e integraciones con APIs para quitar trabajo manual.",
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <header className="section__head">
          <p className="section__kicker reveal">01 — Sobre mí</p>
          <h2 className="section__title reveal">
            Del código a producción, <span className="muted">sin intermediarios.</span>
          </h2>
        </header>

        <div className="bento">
          <article className="card spot bento__intro reveal">
            <p className="bento__big">
              Soy <strong>Alejandro Sotelo</strong>. Me gusta llevar una idea desde la primera
              pantalla hasta el servidor donde vive, y cuidar que siga funcionando después del
              lanzamiento.
            </p>
            <p>
              Empecé en 2022 maquetando páginas y haciendo juegos en JavaScript. Hoy construyo
              tiendas en línea en producción, sistemas de ventas con varias cajas en simultáneo y
              automatizo infraestructura en AWS, incluyendo recuperación ante desastres entre
              regiones.
            </p>
            <p className="muted">
              Fuera del código: música y siempre algo nuevo que aprender.
            </p>
          </article>

          <article className="card spot bento__terminal reveal" aria-label="Resumen en formato terminal">
            <div className="window__bar">
              <span /><span /><span />
              <p>~/alejandro — zsh</p>
            </div>
            <pre className="terminal__body">
<span className="t-prompt">❯</span> whoami{"\n"}
<span className="t-out">alejandro-sotelo · full-stack & cloud</span>{"\n\n"}
<span className="t-prompt">❯</span> cat stack.yml{"\n"}
<span className="t-key">frontend</span>: <span className="t-str">react, next.js, typescript</span>{"\n"}
<span className="t-key">backend</span>:  <span className="t-str">node, express, fastify</span>{"\n"}
<span className="t-key">data</span>:     <span className="t-str">postgresql, prisma, supabase</span>{"\n"}
<span className="t-key">cloud</span>:    <span className="t-str">aws, terraform, python</span>{"\n\n"}
<span className="t-prompt">❯</span> ./deploy --prod{"\n"}
<span className="t-ok">✓ build   ✓ tests   ✓ infra</span>{"\n"}
<span className="t-out">en producción</span><span className="t-cursor" aria-hidden="true">▍</span>
            </pre>
          </article>

          {pillars.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card spot bento__pillar reveal">
              <span className="icon-chip"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}

          <article className="card spot bento__focus reveal">
            <span className="icon-chip"><FiTrendingUp aria-hidden="true" /></span>
            <div>
              <h3>Enfoque actual</h3>
              <p>Productos web que venden y la nube que los sostiene: rendimiento, seguridad y despliegues sin sustos.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
