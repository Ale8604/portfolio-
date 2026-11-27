import { skillGroups } from "../data/profile.js";

const items = skillGroups.flatMap((g) => g.items);

export default function Marquee() {
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map(({ name, icon: Icon, color }) => (
        <li key={name} style={{ "--brand": color }}>
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="Tecnologías que uso">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
