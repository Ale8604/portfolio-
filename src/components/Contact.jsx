import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiSend, FiGithub, FiLinkedin, FiInstagram, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { profile, emailjsConfig } from "../data/profile.js";

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, form.current, {
        publicKey: emailjsConfig.publicKey,
      });
      setStatus("sent");
      form.current.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="section contact-section">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact">
        <div className="contact__intro">
          <p className="section__kicker reveal">04 — Contacto</p>
          <h2 className="contact__title reveal">
            ¿Construimos <span className="gradient-text">algo juntos?</span>
          </h2>
          <p className="reveal">
            Cuéntame qué quieres construir o automatizar. También puedes escribirme solo para
            saludar; respondo a todos los mensajes.
          </p>
          <ul className="contact__social reveal">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <FiGithub aria-hidden="true" /> github.com/Ale8604
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.instagram} target="_blank" rel="noreferrer">
                <FiInstagram aria-hidden="true" /> Instagram
              </a>
            </li>
          </ul>
        </div>

        <form ref={form} className="card spot form reveal" onSubmit={onSubmit}>
          <div className="form__row">
            <label htmlFor="user_name">Nombre</label>
            <input id="user_name" name="user_name" type="text" autoComplete="name" required
              placeholder="¿Cómo te llamas?" />
          </div>
          <div className="form__row">
            <label htmlFor="user_email">Correo</label>
            <input id="user_email" name="user_email" type="email" autoComplete="email" required
              placeholder="tu@correo.com" />
          </div>
          <div className="form__row">
            <label htmlFor="user_message">Mensaje</label>
            <textarea id="user_message" name="user_message" rows="5" required
              placeholder="Cuéntame sobre tu proyecto" />
          </div>

          <button className="btn btn--primary form__submit" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Enviando…" : (<>Enviar mensaje <FiSend aria-hidden="true" /></>)}
          </button>

          <p className="form__status" role="status" aria-live="polite">
            {status === "sent" && (
              <span className="is-ok"><FiCheckCircle aria-hidden="true" /> Mensaje enviado. Te responderé pronto.</span>
            )}
            {status === "error" && (
              <span className="is-error">
                <FiAlertCircle aria-hidden="true" /> No se pudo enviar. Inténtalo de nuevo o escríbeme por LinkedIn.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
