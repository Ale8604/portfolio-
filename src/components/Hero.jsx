import { useEffect, useState } from "react";
import { FiArrowRight, FiArrowDown, FiGithub, FiLinkedin } from "react-icons/fi";
import { profile, skillGroups } from "../data/profile.js";
import { projects } from "../data/projects.js";

const words = ["tiendas en línea", "sistemas de ventas", "infraestructura en AWS", "automatizaciones"];

function useTyping(list, { type = 70, erase = 35, hold = 1600 } = {}) {
  const [text, setText] = useState(list[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, pos = list[0].length, deleting = true, t;
    const tick = () => {
      if (deleting) {
        pos--;
        if (pos === 0) { deleting = false; i = (i + 1) % list.length; }
      } else {
        pos++;
      }
      setText(list[i].slice(0, pos));
      const done = !deleting && pos === list[i].length;
      if (done) deleting = true;
      t = setTimeout(tick, done ? hold : deleting ? erase : type);
    };
    t = setTimeout(tick, hold);
    return () => clearTimeout(t);
  }, [list, type, erase, hold]);
  return text;
}

export default function Hero() {
  const typed = useTyping(words);
  const total = projects.length;
  const since = 2022;
  const techCount = skillGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="inicio" className="hero spot">
      <div className="hero__aurora" aria-hidden="true">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
      </div>
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__spot" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="badge reveal">
          <span className="dot" aria-hidden="true" />
          <span className="badge__name">{profile.name} · </span>Disponible para proyectos
        </p>

        <h1 className="hero__title">
          <span className="line"><span>Full-Stack</span></span>
          <span className="line"><span className="gradient-text">&amp; Cloud Engineer.</span></span>
        </h1>

        <p className="hero__typed reveal">
          Construyo <span className="typed">{typed}</span>
          <span className="caret" aria-hidden="true" />
        </p>

        <p className="hero__lead reveal">
          Llevo ideas de la primera pantalla hasta producción: interfaces en React, APIs en Node,
          bases de datos en PostgreSQL e infraestructura en AWS definida con Terraform.
        </p>

        <div className="hero__actions reveal">
          <a href="#proyectos" className="btn btn--primary btn--lg">
            Ver proyectos <FiArrowRight aria-hidden="true" />
          </a>
          <a href="#contacto" className="btn btn--ghost btn--lg">Contáctame</a>
          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          </div>
        </div>

        <dl className="hero__stats reveal">
          <div><dt>Proyectos</dt><dd>{total}</dd></div>
          <div><dt>Tecnologías</dt><dd>{techCount}</dd></div>
          <div><dt>Programando desde</dt><dd>{since}</dd></div>
        </dl>
      </div>

      <a href="#sobre-mi" className="hero__scroll" aria-label="Bajar a Sobre mí">
        <FiArrowDown />
      </a>
    </section>
  );
}
