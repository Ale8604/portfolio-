/**
 * Monograma AS: la pierna derecha de la A es la columna de la S, que remata
 * con un gancho sobre el vértice y un barrido bajo la base, como un tag.
 * Trazo grueso contra trazo fino; el cuadrado cobalto es el "punto" del tag.
 */
export default function Logo({ className = "" }) {
  return (
    <svg className={className} viewBox="8 2 104 118" aria-hidden="true" focusable="false">
      <polygon points="17,100 31,100 63,24 56,17" fill="currentColor" />
      <line x1="37" y1="74" x2="83" y2="74" stroke="currentColor" strokeWidth="4.5" />
      <path
        d="M83 33 C85 14 64 6 58 20 L94 98 C99 110 88 118 74 116 C64 115 58 111 54 106"
        fill="none"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="98" y="107" width="8" height="8" className="logo__dot" />
    </svg>
  );
}
