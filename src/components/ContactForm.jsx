import { useRef, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ENDPOINT = "https://api.web3forms.com/submit";

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}

/**
 * Sends the message straight to the site owner's inbox through Web3Forms
 * (the access key is meant to be public; it can only deliver to the owner's email).
 * With no key configured, it falls back to opening the visitor's email app.
 */
export default function ContactForm({ to, accessKey }) {
  const [values, setValues] = useState({ name: "", email: "", message: "", botcheck: false });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed | mailto
  const [sentTo, setSentTo] = useState("");
  const busy = useRef(false);

  const onChange = (e) => {
    const { name, type, checked, value } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setState("idle");
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!accessKey) {
      const subject = `Portfolio inquiry from ${name}`;
      const body = `${message}\n\n${name}\n${email}`;
      const a = document.createElement("a");
      a.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      a.click();
      setState("mailto");
      return;
    }

    // Honeypot: real visitors never tick the hidden box. Pretend it worked.
    if (values.botcheck) {
      setSentTo(email);
      setState("sent");
      return;
    }

    busy.current = true;
    setState("sending");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio message from ${name}`,
          from_name: "Portfolio contact form",
          name,
          email,
          message,
          botcheck: ""
        }),
        signal: ctrl.signal
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSentTo(email);
        setValues({ name: "", email: "", message: "", botcheck: false });
        setState("sent");
      } else {
        setState("failed");
      }
    } catch {
      setState("failed");
    } finally {
      clearTimeout(timer);
      busy.current = false;
    }
  };

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? "textarea" : "input";
    return (
      <div className="field">
        <label htmlFor={`cf-${name}`}>{label}</label>
        <Tag
          id={`cf-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `cf-${name}-err` : undefined}
          disabled={state === "sending"}
          {...props}
        />
        {errors[name] && <p className="error" id={`cf-${name}-err`}>{errors[name]}</p>}
      </div>
    );
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {field("name", "Name", { type: "text", autoComplete: "name", maxLength: 100 })}
      {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", maxLength: 150 })}
      {field("message", "Message", { rows: 5, maxLength: 3000 })}

      {/* Honeypot for bots; hidden from people and screen readers */}
      <div className="hp" aria-hidden="true">
        <label>Leave this empty <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" checked={values.botcheck} onChange={onChange} /></label>
      </div>

      <button className="btn btn-primary" type="submit" disabled={state === "sending"} aria-busy={state === "sending"}>
        {state === "sending" ? "Sending…" : accessKey ? "Send message" : "Send via email"}
      </button>

      <div className="form-status" aria-live="polite">
        {state === "sent" && <p role="status">Thank you! Your message was sent. I'll reply to {sentTo}.</p>}
        {state === "mailto" && <p role="status">Your email app should open with the message ready to send. If it doesn't, write to {to} directly.</p>}
      </div>
      {state === "failed" && (
        <p className="form-status form-error" role="alert">
          Sorry, your message couldn't be sent. Please try again, or email me at <a href={`mailto:${to}`}>{to}</a>.
        </p>
      )}
    </form>
  );
}