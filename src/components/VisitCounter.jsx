import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import site from "../data/site.json";

// One shared lookup, so several counters on the page make a single request.
let pending = null;

function loadScript(code) {
  if (document.querySelector("script[data-goatcounter]")) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "//gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`; // records the page view (no cookies)
  document.head.appendChild(s);
}

function lookup(code) {
  if (!pending) {
    pending = fetch(`https://${code}.goatcounter.com/counter//.json`, { headers: { Accept: "application/json" } })
      .then((r) => r.json().catch(() => null))
      .then((d) => {
        if (!d || d.count === undefined || d.count === null) return null;
        const value = Number(String(d.count).replace(/\D/g, ""));
        return Number.isFinite(value) ? String(value) : null;
      })
      .catch(() => null);
  }
  return pending;
}

/**
 * Real visit count from GoatCounter. It shows nothing until the count loads,
 * and nothing at all if GoatCounter is not set up or can't be reached (never a made-up number).
 */
export default function VisitCounter({ className = "" }) {
  const code = (import.meta.env.VITE_GOATCOUNTER || site.goatcounter || "").trim();
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!code) return;
    loadScript(code);
    let alive = true;
    lookup(code).then((c) => alive && setCount(c));
    return () => { alive = false; };
  }, [code]);

  if (!code || !count) return null;
  return createPortal(
    <p className={`visits ${className}`} title="Total page views, counted without cookies">
      <span className="visits-dot" aria-hidden="true" />
      <strong>{count}</strong> visits
    </p>,
    document.body
  );
}