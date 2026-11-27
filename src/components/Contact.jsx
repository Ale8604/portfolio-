import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FiSend, FiGithub, FiLinkedin, FiInstagram, FiCheck, FiAlertCircle, FiUser, FiMail, FiRotateCcw,
} from "react-icons/fi";
import { profile, emailjsConfig } from "../data/profile.js";

const TOPICS = ["Proyecto web", "Cloud / DevOps", "Automatización", "Oportunidad laboral", "Otro"];
const MAX = 1000;
const MIN = 20;
const DRAFT_KEY = "contacto-borrador";
const EMPTY = { name: "", email: "", message: "", topic: TOPICS[0], company: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Escribe tu nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Revisa el correo, parece incompleto.";
  if (v.message.trim().length < MIN) e.message = `Cuéntame un poco más (mínimo ${MIN} caracteres).`;
  return e;
}

function loadDraft() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}"), company: "" };
  } catch {
    return EMPTY;
  }
}

export default function Contact() {
  const [values, setValues] = useState(loadDraft);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [sentTo, setSentTo] = useState(null);

  // guarda el borrador para no perder lo escrito si se recarga la página
  useEffect(() => {
    const { name, email, message, topic } = values;
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ name, email, message, topic }));
  }, [values]);

  const errors = validate(values);
  const show = (field) => touched[field] && errors[field];

  const set = (field) => (e) => {
    const value = field === "message" ? e.target.value.slice(0, MAX) : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (status === "error") setStatus("idle");
  };
  const blur = (field) => () => setTouched((t) => ({ ...t, [field]: true }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) {
      const first = ["name", "email", "message"].find((f) => errors[f]);
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    // campo trampa: los bots lo rellenan, las personas no lo ven
    if (values.company) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          user_name: values.name.trim(),
          user_email: values.email.trim(),
          reply_to: values.email.trim(),
          topic: values.topic,
          user_message: `Tema: ${values.topic}\n\n${values.message.trim()}`,
        },
        { publicKey: emailjsConfig.publicKey }
      );
      setSentTo({ name: values.name.trim().split(" ")[0], email: values.email.trim() });
      setStatus("sent");
      setValues(EMPTY);
      setTouched({});
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setSentTo(null);
  };

  const left = MAX - values.message.length;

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

        <div className="card spot form-card reveal">
          {status === "sent" ? (
            <div className="form-done" role="status" aria-live="polite">
              <span className="form-done__icon"><FiCheck aria-hidden="true" /></span>
              <h3>¡Mensaje enviado{sentTo ? `, ${sentTo.name}` : ""}!</h3>
              <p>
                Gracias por escribirme. Te responderé
                {sentTo ? <> a <strong>{sentTo.email}</strong></> : " pronto"}.
              </p>
              <button type="button" className="btn btn--ghost" onClick={reset}>
                <FiRotateCcw aria-hidden="true" /> Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__head">
                <h3>Envíame un mensaje</h3>
                <p>Lo recibo directo en mi correo.</p>
              </div>

              <fieldset className="topics">
                <legend>¿Sobre qué quieres hablar?</legend>
                <div className="topics__list">
                  {TOPICS.map((t) => (
                    <label key={t} className={`topic ${values.topic === t ? "is-active" : ""}`}>
                      <input
                        type="radio"
                        name="topic"
                        value={t}
                        checked={values.topic === t}
                        onChange={set("topic")}
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="form__grid">
                <div className={`field ${show("name") ? "has-error" : ""}`}>
                  <label htmlFor="c-name">Nombre</label>
                  <div className="field__control">
                    <FiUser aria-hidden="true" />
                    <input
                      id="c-name"
                      type="text"
                      autoComplete="name"
                      placeholder="¿Cómo te llamas?"
                      value={values.name}
                      onChange={set("name")}
                      onBlur={blur("name")}
                      aria-invalid={!!show("name")}
                      aria-describedby={show("name") ? "c-name-err" : undefined}
                    />
                  </div>
                  {show("name") && <p className="field__error" id="c-name-err">{errors.name}</p>}
                </div>

                <div className={`field ${show("email") ? "has-error" : ""}`}>
                  <label htmlFor="c-email">Correo</label>
                  <div className="field__control">
                    <FiMail aria-hidden="true" />
                    <input
                      id="c-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="tu@correo.com"
                      value={values.email}
                      onChange={set("email")}
                      onBlur={blur("email")}
                      aria-invalid={!!show("email")}
                      aria-describedby={show("email") ? "c-email-err" : undefined}
                    />
                  </div>
                  {show("email") && <p className="field__error" id="c-email-err">{errors.email}</p>}
                </div>
              </div>

              <div className={`field ${show("message") ? "has-error" : ""}`}>
                <div className="field__label-row">
                  <label htmlFor="c-message">Mensaje</label>
                  <span className={`field__count ${left < 100 ? "is-low" : ""}`} aria-live="polite">
                    {values.message.length}/{MAX}
                  </span>
                </div>
                <textarea
                  id="c-message"
                  rows="5"
                  placeholder="¿Qué quieres construir? Cuéntame la idea, los plazos o cualquier detalle útil."
                  value={values.message}
                  onChange={set("message")}
                  onBlur={blur("message")}
                  aria-invalid={!!show("message")}
                  aria-describedby={show("message") ? "c-message-err" : undefined}
                />
                {show("message") && <p className="field__error" id="c-message-err">{errors.message}</p>}
              </div>

              {/* campo trampa anti-spam, oculto para personas */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="c-company">Empresa</label>
                <input id="c-company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
              </div>

              {status === "error" && (
                <div className="form__alert" role="alert">
                  <FiAlertCircle aria-hidden="true" />
                  <span>
                    No se pudo enviar el mensaje. Revisa tu conexión e inténtalo otra vez, o escríbeme por{" "}
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
                  </span>
                </div>
              )}

              <button className="btn btn--primary form__submit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? (
                  <><span className="spinner" aria-hidden="true" /> Enviando…</>
                ) : (
                  <>Enviar mensaje <FiSend aria-hidden="true" /></>
                )}
              </button>
              <p className="form__note">Tu borrador se guarda en este navegador mientras escribes.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
