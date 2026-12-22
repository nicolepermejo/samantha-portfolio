import Icon from "./Icon.jsx";

/** A bento card: icon tile, small uppercase title, optional one-line description. */
export default function Card({ id, icon, title, sub, className = "", children }) {
  const hid = id ? `${id}-title` : undefined;
  return (
    <section id={id} className={`card ${className}`} aria-labelledby={hid}>
      <header className="card-head">
        <span className="ico"><Icon name={icon} size={18} /></span>
        <h2 id={hid} className="card-title">{title}</h2>
      </header>
      {sub && <p className="card-sub">{sub}</p>}
      {children}
    </section>
  );
}