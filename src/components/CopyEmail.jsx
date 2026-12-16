import { useState } from "react";

export default function CopyEmail({ email }) {
  const [msg, setMsg] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMsg("Copied to clipboard");
    } catch {
      setMsg("Couldn't copy. Please select the address above.");
    }
    setTimeout(() => setMsg(""), 2500);
  };

  return (
    <div className="copy-row">
      <button type="button" className="btn btn-ghost" onClick={copy}>Copy email</button>
      <span className="copy-msg" role="status" aria-live="polite">{msg}</span>
    </div>
  );
}