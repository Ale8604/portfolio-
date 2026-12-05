import { FiArrowRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { profile } from "../data/profile.js";
import GlassScene from "./GlassScene.jsx";

export default function Hero() {
  return (
    <section id="inicio" className="hero" data-enter>
      <GlassScene />
      <div className="wrap hero__inner">
        <div className="hero__text">
          <h1 className="hero__title">
            <span>Desarrollador full-stack</span> <span>y cloud en AWS</span>
          </h1>
          <p className="hero__lead">
            Soy Alejandro Sotelo. Construyo tiendas en línea, sistemas de ventas y la
            infraestructura en AWS que los sostiene, desde la interfaz en React hasta Terraform.
          </p>
          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos <FiArrowRight aria-hidden="true" />
            </a>
            <a href="#contacto" className="btn btn--ghost">Enviar un mensaje</a>
          </div>
          <p className="hero__fact">
            <span className="dot" aria-hidden="true" />
            <span className="hero__fact-text">Programando desde 2022, disponible para proyectos nuevos</span>
            <span className="hero__social">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub de Alejandro"><FiGithub /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Alejandro"><FiLinkedin /></a>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
