// Default screen ratios (width / height) used until the real image loads.
export const DEFAULT_RATIO = { web: 16 / 9, desktop: 16 / 10, mobile: 9 / 19 };

/**
 * A device-appropriate frame (browser, desktop window, or phone) around any content.
 * The screen box uses the given ratio (the first screenshot's real ratio), and images
 * inside it use object-fit: contain, so nothing is ever cropped or stretched.
 */
export default function DeviceFrame({ device, ratio, title, children }) {
  const screen = (
    <div className="screen" style={{ aspectRatio: String(ratio) }}>
      {children}
    </div>
  );

  if (device === "mobile") {
    return (
      <div className="frame frame-phone">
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