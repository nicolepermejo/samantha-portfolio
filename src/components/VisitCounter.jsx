import { useEffect } from "react";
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

  useEffect(() => {
    if (!code) return;
    loadScript(code);
  }, [code]);

  if (!code) return null;
  return createPortal(
    <img
      className={`visits ${className}`}
      src={`https://${code}.goatcounter.com/counter/%2F.svg`}
      alt="Total page views"
      title="Total page views, counted without cookies"
      style={{ position: "fixed", zIndex: 9999, visibility: "visible", opacity: 1 }}
    />,
    document.body
  );
}