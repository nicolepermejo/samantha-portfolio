import { useEffect, useRef } from "react";

/**
 * Full-screen image viewer built on the native <dialog> element:
 * focus is trapped, Esc closes it, and the page behind is inert.
 * Arrow keys and swipe move between images; clicking outside the image closes it.
 */
export default function Lightbox({ images, index, title, onIndex, onClose }) {
  const ref = useRef(null);
  const touch = useRef(null);
  const n = images.length;
  const img = images[index];

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden"; // lock page scroll while open
    return () => { html.style.overflow = previous; };
  }, []);

  const close = () => ref.current?.close(); // fires "close", which tells the parent
  const go = (d) => onIndex((index + d + n) % n);

  const onKeyDown = (e) => {
    if (n < 2) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
  };
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    const s = touch.current;
    touch.current = null;
    if (!s || n < 2) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };
  const backdrop = (e) => { if (e.target === e.currentTarget) close(); };

  return (
    <dialog ref={ref} className="lightbox" aria-label={`${title} screenshots`} onClose={onClose} onKeyDown={onKeyDown} onClick={backdrop}>
      <div className="lb-top">
        <span className="lb-count">{title}{n > 1 ? ` · ${index + 1} / ${n}` : ""}</span>
        <button type="button" className="lb-btn" onClick={close} aria-label="Close enlarged image">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className="lb-stage" onClick={backdrop} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {n > 1 && (
          <button type="button" className="lb-btn lb-nav lb-prev" onClick={() => go(-1)} aria-label="Previous image">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
        <img className="lb-img" src={img.src} alt={img.alt} />
        {n > 1 && (
          <button type="button" className="lb-btn lb-nav lb-next" onClick={() => go(1)} aria-label="Next image">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
      </div>
      {img.caption && <p className="lb-caption">{img.caption}</p>}
    </dialog>
  );
}