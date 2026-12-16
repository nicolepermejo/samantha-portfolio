import { useState } from "react";

// Default screen ratios (width / height) used until the real image loads.
const DEFAULT_RATIO = { web: 16 / 9, desktop: 4 / 3, mobile: 9 / 19 };

/**
 * Shows a screenshot inside a device-appropriate frame.
 * The screen box takes the image's REAL aspect ratio once it loads, and the
 * image is drawn with object-fit: contain, so nothing is ever cropped or stretched.
 * If the file is missing, onMissing() lets the parent drop the frame entirely.
 */
export default function DeviceFrame({ device, src, alt, title, onMissing }) {
  const [ratio, setRatio] = useState(DEFAULT_RATIO[device] ?? 16 / 9);

  const screen = (
    <div className="screen" style={{ aspectRatio: String(ratio) }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={(e) => {
          const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
          if (w && h) setRatio(w / h);
        }}
        onError={onMissing}
      />
    </div>
  );

  if (device === "mobile") {
    return (
      <div className="frame frame-phone" style={{ "--ratio": ratio }}>
        <span className="phone-speaker" aria-hidden="true" />
        {screen}
        <span className="phone-bar" aria-hidden="true" />
      </div>
    );
  }
  if (device === "desktop") {
    return (
      <div className="frame frame-window">
        <div className="titlebar" aria-hidden="true">
          <span>{title}</span>
          <span className="controls">—  ☐  ✕</span>
        </div>
        {screen}
      </div>
    );
  }
  return (
    <div className="frame frame-browser">
      <div className="browserbar" aria-hidden="true">
        <span className="dots"><i /><i /><i /></span>
        <span className="address" />
      </div>
      {screen}
    </div>
  );
}