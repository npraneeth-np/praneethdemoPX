import { useState } from "react";
import { faqs } from "../data.js";
import Notice from "../components/Notice.jsx";
import { trackEvent } from "../utils/px.js";

export default function Support() {
  const [topic, setTopic] = useState("Accounts");
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    if (message.trim().length < 10) return setMsg({ kind: "error", text: "Tell us a bit more (at least 10 characters) so we can help." });
    trackEvent("support_request_sent", { topic });
    setMsg({ kind: "success", text: "Message sent. We reply within one business day." });
    setMessage("");
  };

  return (
    <>
      <h1>Help</h1>
      <div className="two-col">
        <section>
          <h2>Common questions</h2>
          {faqs.map((f, i) => (
            <details key={f.q} id={`faq-${i + 1}`} onToggle={(e) => e.target.open && trackEvent("faq_opened", { question: f.q })}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <form className="card form" onSubmit={submit} noValidate>
          <h2>Message us</h2>
          <Notice kind={msg?.kind}>{msg?.text}</Notice>
          <label htmlFor="topic">Topic</label>
          <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {["Accounts", "Cards", "Transfers", "Loans", "Something else"].map((t) => <option key={t}>{t}</option>)}
          </select>
          <label htmlFor="message">How can we help?</label>
          <textarea id="message" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button id="btn-support-submit" className="btn primary" type="submit">Send message</button>
        </form>
      </div>
    </>
  );
}
