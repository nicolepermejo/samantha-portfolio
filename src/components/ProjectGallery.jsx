import { useEffect, useRef, useState } from "react";
import DeviceFrame, { DEFAULT_RATIO } from "./DeviceFrame.jsx";
import Lightbox from "./Lightbox.jsx";

const DELAY = 5000;
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Auto-advancing screenshot carousel inside a device frame.
 * - Pauses while hovered (mouse), keyboard-focused, off-screen, in a hidden tab, or enlarged.
 * - Has prev / next, a pause button, dots, a counter, swipe, and arrow keys.
 * - Starts paused when the visitor prefers reduced motion.
 * - Click / tap an image to enlarge it.
 * - Images that fail to load are dropped; if none load, onMissing() is called.
 */
export default function ProjectGallery({ project, onMissing }) {
  const { device, title } = project;
  const rootRef = useRef(null);
  const touch = useRef(null);

  const [failed, setFailed] = useState(() => new Set());
  const images = (project.images ?? []).filter((i) => !failed.has(i.src));
  const n = images.length;

  const [index, setIndex] = useState(0);
  const [ratio, setRatio] = useState(project.ratio ?? DEFAULT_RATIO[device] ?? 16 / 9);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hover, setHover] = useState(false);
  const [kbFocus, setKbFocus] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [lb, setLb] = useState(null);

  const cur = Math.min(index, Math.max(n - 1, 0));
  const running = n > 1 && playing && inView && tabVisible && !hover && !kbFocus && lb === null;

  useEffect(() => {
    if ((project.images ?? []).length && n === 0) onMissing?.();
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((cur + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [running, cur, n]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [n > 0]);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (n === 0) return null;

  const go = (i) => setIndex((i + n) % n);
  const current = images[cur];
  const previous = n > 1 ? images[(cur - 1 + n) % n] : null;
  const next = n > 1 ? images[(cur + 1) % n] : null;

  const onKeyDown = (e) => {
    if (n < 2) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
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
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
  };
  const closeLightbox = () => {
    setLb(null);
    // Return focus to the active slide's button (the opener may be inert by now).
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) {
        rootRef.current?.querySelector(".slide.is-active .slide-open")?.focus();
      }
    });
  };

  return (
    <>
      <div
        ref={rootRef}
        className={`gallery gallery--${device}`}
        style={{ "--ratio": ratio }}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} screenshots`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
        onFocus={(e) => setKbFocus(e.target.matches(":focus-visible"))}
        onBlur={() => setKbFocus(false)}
        onKeyDown={onKeyDown}
      >
        {n > 1 && device !== "mobile" && (
          <div className="gallery-peeks" aria-hidden="true">
            <div className="gallery-peek gallery-peek--previous">
              <img src={previous.src} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="gallery-peek gallery-peek--next">
              <img src={next.src} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        )}
        <DeviceFrame device={device} ratio={ratio} title={title}>
          <div className="slides" aria-live={running ? "off" : "polite"} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {images.map((img, i) => (
              <div
                key={img.src}
                className={`slide ${i === cur ? "is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                inert={i === cur ? undefined : ""}
              >
                <button type="button" className="slide-open" onClick={() => setLb(i)} aria-label={`Enlarge image: ${img.alt}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onLoad={(e) => {
                      const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                      if (i === 0 && w && h) setRatio(w / h);
                    }}
                    onError={() => setFailed((f) => new Set(f).add(img.src))}
                  />
                </button>
              </div>
            ))}
          </div>
          {n > 1 && (
            <div className="gallery-arrows" role="group" aria-label="Screenshot carousel controls">
              <button type="button" className="gallery-control gallery-prev" onClick={() => go(cur - 1)} aria-label="Previous image">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="gallery-control gallery-next" onClick={() => go(cur + 1)} aria-label="Next image">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="gallery-control gallery-pause" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause automatic slideshow" : "Play automatic slideshow"}>
                {playing ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
                )}
              </button>
            </div>
          )}
          <span className="zoom-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </DeviceFrame>

        {current.caption && <p className="g-caption">{current.caption}</p>}
      </div>

      {lb !== null && (
        <Lightbox images={images} index={Math.min(lb, n - 1)} title={title} onIndex={(i) => { setLb(i); setIndex(i); }} onClose={closeLightbox} />
      )}
    </>
  );
}