import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}

export default function ContactForm({ to }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("");
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const subject = `Portfolio inquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const a = document.createElement("a");
    a.href = href;
    a.click();
    setStatus(`Your email app should open with the message ready to send. If it doesn't, write to ${to} directly.`);
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`cf-${name}`}>{label}</label>
      {props.rows ? (
        <textarea id={`cf-${name}`} name={name} value={values[name]} onChange={onChange}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `cf-${name}-err` : undefined} {...props} />
      ) : (
        <input id={`cf-${name}`} name={name} value={values[name]} onChange={onChange}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `cf-${name}-err` : undefined} {...props} />
      )}
      {errors[name] && <p className="error" id={`cf-${name}-err`}>{errors[name]}</p>}
    </div>
  );

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {field("name", "Name", { type: "text", autoComplete: "name" })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      {field("message", "Message", { rows: 5 })}
      <button className="btn btn-primary" type="submit">Send via email</button>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
