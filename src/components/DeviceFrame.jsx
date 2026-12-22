// Default screen ratios (width / height) used until the real image loads.
export const DEFAULT_RATIO = { web: 16 / 9, desktop: 16 / 9, mobile: 9 / 19.5 };

/**
 * A device-appropriate frame (browser, desktop window, or phone) around any content.
 * The screen's height comes from CSS (--sh) and its width from the image's real
 * ratio (--r), and images inside use object-fit: contain, so nothing is cropped or stretched.
 */
export default function DeviceFrame({ device, ratio, title, children }) {
  const style = { "--r": ratio };
  const screen = <div className="screen">{children}</div>;

  if (device === "mobile") {
    return (
      <div className="frame frame-phone" style={style}>
        <span className="phone-speaker" aria-hidden="true" />
        {screen}
        <span className="phone-bar" aria-hidden="true" />
      </div>
    );
  }
  if (device === "desktop") {
    return (
      <div className="frame frame-window" style={style}>
        <div className="titlebar" aria-hidden="true">
          <span>{title}</span>
          <span className="controls">—  ☐  ✕</span>
        </div>
        {screen}
      </div>
    );
  }
  return (
    <div className="frame frame-browser" style={style}>
      <div className="browserbar" aria-hidden="true">
        <span className="dots"><i /><i /><i /></span>
        <span className="address" />
      </div>
      {screen}
    </div>
  );
}