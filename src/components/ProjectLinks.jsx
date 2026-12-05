import { FiArrowUpRight, FiGithub, FiLock } from "react-icons/fi";

export default function ProjectLinks({ p }) {
  return (
    <div className="links">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer" className="link link--solid">
          Ver sitio en vivo <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer" className="link">
          <FiGithub aria-hidden="true" /> Ver código
        </a>
      )}
      {p.private && !p.repo && (
        <span className="link link--muted">
          <FiLock aria-hidden="true" /> Código privado del cliente
        </span>
      )}
    </div>
  );
}
