import { FiGithub, FiLinkedin, FiInstagram, FiArrowUp } from "react-icons/fi";
import { profile } from "../data/profile.js";

const links = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "stack", label: "Stack" },
  { id: "contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <a href="#inicio" className="footer__brand">
            <span className="nav__mark">AS</span>
            <span>
              <strong>{profile.name}</strong>
              <small>{profile.role}</small>
            </span>
          </a>

          <nav aria-label="Pie de página">
            <ul className="footer__nav">
              {links.map((l) => (
                <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="footer__links">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
            <a href="#inicio" aria-label="Volver arriba" className="footer__top"><FiArrowUp /></a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Hecho con React + Vite</p>
        </div>
      </div>
    </footer>
  );
}
