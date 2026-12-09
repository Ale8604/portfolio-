import { useEffect } from "react";

// Hace aparecer suavemente los bloques al entrar en pantalla.
// Sin JS (o si algo falla) el contenido queda visible: la clase la pone este hook.
const SELECTOR = [
  ".section__head",
  ".work",
  ".panel",
  ".early",
  ".contact__intro",
  ".form-card",
].join(",");

export default function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = [...document.querySelectorAll(SELECTOR)];
    // escalonado dentro de cada grupo de hermanos
    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.matches(SELECTOR));
      el.style.setProperty("--i", Math.min(sibs.indexOf(el), 4));
      el.classList.add("reveal");
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
