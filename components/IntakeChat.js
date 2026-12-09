"use client";

import { useState } from "react";

const SUGGESTIONS = [
  "Leaking kitchen tap",
  "AC not cooling",
  "Socket sparking",
  "Washing machine won't drain",
];

export default function IntakeChat() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi Ada 👋 What's broken or not working today?" },
  ]);
  const [draft, setDraft] = useState({});
  const [ready, setReady] = useState(false);
  const [chips, setChips] = useState([]);
  const [source, setSource] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  async function send(value) {
    const content = String(value || "").trim();
    if (!content || busy) return;

    const nextMessages = [...messages, { role: "user", text: content }];
    setMessages(nextMessages);
    setText("");
    setBusy(true);
    setError("");

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, draft }),
      });
      if (!res.ok) throw new Error("The assistant could not reply");
      const data = await res.json();
      setDraft(data.draft || {});
      setReady(Boolean(data.ready));
      setChips(data.suggestions || []);
      setSource(data.source || "rules");
      setMessages([...nextMessages, { role: "assistant", text: data.reply }]);
    } catch (e) {
      setError(e.message);
      setMessages(nextMessages);
    } finally {
      setBusy(false);
    }
  }

  async function createRequest() {
    setCreating(true);
    setError("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, transcript: messages }),
      });
      if (!res.ok) throw new Error("Could not create the request");
      const data = await res.json();
      window.location.href = `/app/requests/${data.id}`;
    } catch (e) {
      setError(e.message);
      setCreating(false);
    }
  }

  const quickChips = messages.length === 1 ? SUGGESTIONS : chips;

  return (
    <div className="chat">
      <div className="chat-head">
        <span className="mock-avatar" aria-hidden="true">AI</span>
        <div>
          <strong>Repair Assistant</strong>
          <span>{source === "ai" ? "Live AI model" : source === "rules" ? "Offline rules" : "AI intake"}</span>
        </div>
        <span className="mock-live" aria-hidden="true" />
      </div>

      <div className="chat-thread">
        {messages.map((m, i) => (
          <p key={i} className={`bubble ${m.role === "user" ? "user" : "ai"}`}>
            {m.text}
          </p>
        ))}
        {busy && <p className="bubble ai">…</p>}
      </div>

      {error && <p className="form-error">{error}</p>}

      {ready ? (
        <div className="chat-summary">
          <p className="structured-label">Structured request</p>
          <div className="chips">
            <span className="chip">{draft.category}</span>
            <span className="chip">{draft.urgency}</span>
            <span className="chip">{draft.location}</span>
            <span className="chip">{draft.availability}</span>
          </div>
          <p className="chat-summary-text">{draft.description}</p>
          <button type="button" className="btn btn-primary" onClick={createRequest} disabled={creating}>
            {creating ? "Creating request…" : "Create request & find professionals"}
          </button>
        </div>
      ) : (
        <div className="chat-input">
          <textarea
            className="input chat-textarea"
            rows={3}
            placeholder="Describe the repair in your own words…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(text);
              }
            }}
          />
          {quickChips.length > 0 && (
            <div className="quick-chips">
              {quickChips.map((s) => (
                <button key={s} type="button" className="chip chip-btn" onClick={() => send(s)} disabled={busy}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <button type="button" className="btn btn-primary" onClick={() => send(text)} disabled={busy || !text.trim()}>
            {busy ? "Thinking…" : "Send"}
          </button>
        </div>
      )}
    </div>
  );
}
