/** "Tools I work with" strip: a slow scrolling row inside a rounded bar. Pauses on hover. */
export default function Marquee({ items }) {
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
  return (
    <div className="tools">
      <div className="tools-label">
        <small>Daily drivers</small>
        <strong>Tools I work with</strong>
      </div>
      <div className="marquee" aria-label={`Tools I work with: ${items.join(", ")}`}>
        <div className="marquee-track">{row(false)}{row(true)}</div>
      </div>
    </div>
  );
}