import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import site from "../data/site.json";

function loadScript(code) {
  if (document.querySelector("script[data-goatcounter]")) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "//gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`; // records the page view (no cookies)
  document.head.appendChild(s);
}

/**
 * GoatCounter's official SVG counter is used because its JSON endpoint
 * reports zero even when the page's visit count is non-zero.
 */
export default function VisitCounter({ className = "" }) {
  const code = (import.meta.env.VITE_GOATCOUNTER || site.goatcounter || "").trim();
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!code) return;
    loadScript(code);
    let alive = true;

    fetch("/api/counter")
      .then((response) => response.ok ? response.text() : "")
      .then((svg) => {
        const match = svg.match(/id="gcvc-views"[^>]*>([\d,]+)</);
        if (alive && match) setCount(match[1]);
      })
      .catch(() => null);

    return () => { alive = false; };
  }, [code]);

  if (!code || count === null) return null;
  return createPortal(
    <p className={`visits ${className}`} title="Total page views, counted without cookies">
      <span className="visits-dot" aria-hidden="true" />
      <strong>{count}</strong> visits
    </p>,
    document.body
  );
}