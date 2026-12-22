import { useEffect, useLayoutEffect, useRef, useState } from "react";
import DeviceFrame, { DEFAULT_RATIO } from "./DeviceFrame.jsx";
import Lightbox from "./Lightbox.jsx";

const DELAY = 5000;
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");

/**
 * A project "stage": vertical timeline, the project text (intro), and a slider where
 * the current screenshot is shown large and the next ones peek in from the right.
 * - Auto-advances; pauses on mouse hover, keyboard focus, off-screen, hidden tab, or enlarged view.
 * - Prev / next / pause buttons, timeline dots, swipe, arrow keys. Starts paused under reduced motion.
 * - Click the current screenshot to enlarge it; click a peeking one to bring it forward.
 * - Each screenshot keeps its own real ratio inside its device frame (never cropped or stretched).
 * - Images that fail to load are dropped; if none load, onMissing() is called.
 */
export default function ProjectGallery({ project, intro, onMissing }) {
  const { device, title } = project;
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const touch = useRef(null);

  const [failed, setFailed] = useState(() => new Set());
  const images = (project.images ?? []).filter((i) => !failed.has(i.src));
  const n = images.length;

  const [index, setIndex] = useState(0);
  const [ratios, setRatios] = useState({});
  const [x, setX] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hover, setHover] = useState(false);
  const [kbFocus, setKbFocus] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [lb, setLb] = useState(null);

  const cur = Math.min(index, Math.max(n - 1, 0));
  const running = n > 1 && playing && inView && tabVisible && !hover && !kbFocus && lb === null;
  const ratioOf = (src) => ratios[src] ?? project.ratio ?? DEFAULT_RATIO[device] ?? 16 / 9;

  useEffect(() => {
    if ((project.images ?? []).length && n === 0) onMissing?.();
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps

  // Slide the track so the current slide sits at the left edge of the viewport.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const el = slideRefs.current[cur];
      if (el) setX(el.offsetLeft);
    };
    measure();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    slideRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [cur, n, ratios]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((cur + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [running, cur, n]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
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
        className={`stage stage--${device} ${n === 1 ? "stage--single" : ""}`}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} screenshots`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
        onFocus={(e) => setKbFocus(e.target.matches(":focus-visible"))}
        onBlur={() => setKbFocus(false)}
        onKeyDown={onKeyDown}
      >
        {n > 1 && (
          <div className="rail" role="group" aria-label="Choose image">
            {images.map((img, i) => (
              <button key={img.src} type="button" className="r-dot" onClick={() => setIndex(i)} aria-label={`Show image ${i + 1} of ${n}: ${img.caption || img.alt}`} aria-current={i === cur ? "true" : undefined}>
                <span>{i === cur ? i + 1 : ""}</span>
              </button>
            ))}
          </div>
        )}

        <div className="stage-text">{intro}</div>

        <div className="stage-view">
          <div ref={trackRef} className="track" style={{ transform: `translateX(${-x}px)` }} aria-live={running ? "off" : "polite"} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {images.map((img, i) => (
              <div key={img.src} ref={(el) => (slideRefs.current[i] = el)} className={`slide ${i === cur ? "is-active" : ""}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} inert={i < cur ? "" : undefined}>
                <DeviceFrame device={device} ratio={ratioOf(img.src)} title={title}>
                  <button
                    type="button"
                    className="slide-open"
                    onClick={() => (i === cur ? setLb(i) : setIndex(i))}
                    aria-label={i === cur ? `Enlarge image: ${img.alt}` : `Show image ${i + 1}: ${img.alt}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      onLoad={(e) => {
                        const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                        if (w && h) setRatios((r) => (r[img.src] === w / h ? r : { ...r, [img.src]: w / h }));
                      }}
                      onError={() => setFailed((f) => new Set(f).add(img.src))}
                    />
                  </button>
                  {i === cur && (
                    <span className="zoom-hint" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  )}
                </DeviceFrame>
              </div>
            ))}
          </div>
        </div>

        <div className="g-controls">
          <p className="g-now" aria-live="polite">
            <span className="g-count">{pad(cur + 1)} / {pad(n)}</span>
            <span className="g-title">{current.caption || current.alt}</span>
          </p>
          {n > 1 && (
            <div className="g-btns">
              <button type="button" className="icon-btn" onClick={() => go(cur - 1)} aria-label="Previous image">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="icon-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause automatic slideshow" : "Play automatic slideshow"}>
                {playing ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
                )}
              </button>
              <button type="button" className="icon-btn" onClick={() => go(cur + 1)} aria-label="Next image">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {lb !== null && (
        <Lightbox images={images} index={Math.min(lb, n - 1)} title={title} onIndex={(i) => { setLb(i); setIndex(i); }} onClose={closeLightbox} />
      )}
    </>
  );
}