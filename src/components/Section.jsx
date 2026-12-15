import useReveal from "../hooks/useReveal.js";

export default function Section({ id, index, title, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container section-grid" ref={ref}>
        <header className="section-head">
          <p className="index">{index}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
