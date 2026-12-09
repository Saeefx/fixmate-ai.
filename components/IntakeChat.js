"use client";

import { useState } from "react";
import { detectCategory } from "@/lib/agent";

const AREAS = ["Lekki", "Ikeja", "Yaba", "Surulere", "Victoria Island", "Gbagada"];
const URGENCY = ["Emergency", "This week", "Flexible"];
const AVAILABILITY = ["Today", "Tomorrow morning", "Tomorrow afternoon", "This weekend"];
const SUGGESTIONS = [
  "Leaking kitchen tap",
  "AC not cooling",
  "Socket sparking",
  "Washing machine won't drain",
];

function promptFor(step, draft) {
  if (step === 1) return `Got it — sounds like ${draft.category}. Where is the property?`;
  if (step === 2) return "How urgent is it?";
  if (step === 3) return "When can someone be available?";
  return null;
}

export default function IntakeChat() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi Ada 👋 What's broken or not working today?" },
  ]);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState({
    description: "",
    category: "",
    location: "",
    urgency: "",
    availability: "",
  });
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function answer(value, patch) {
    const nextDraft = { ...draft, ...patch };
    const nextStep = step + 1;
    setDraft(nextDraft);
    setStep(nextStep);
    setMessages((prev) => {
      const next = [...prev, { role: "user", text: value }];
      const prompt = promptFor(nextStep, nextDraft);
      if (prompt) next.push({ role: "assistant", text: prompt });
      return next;
    });
  }

  function sendProblem() {
    const value = text.trim();
    if (!value) return;
    const category = detectCategory(value);
    setText("");
    answer(value, { description: value, category });
  }

  async function createRequest() {
    setBusy(true);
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
      setBusy(false);
    }
  }

  return (
    <div className="chat">
      <div className="chat-head">
        <span className="mock-avatar" aria-hidden="true">AI</span>
        <div>
          <strong>Repair Assistant</strong>
          <span>Prototype intake · rule-based</span>
        </div>
        <span className="mock-live" aria-hidden="true" />
      </div>

      <div className="chat-thread">
        {messages.map((m, i) => (
          <p key={i} className={`bubble ${m.role === "user" ? "user" : "ai"}`}>
            {m.text}
          </p>
        ))}
      </div>

      {step === 0 && (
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
                sendProblem();
              }
            }}
          />
          <div className="quick-chips">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className="chip chip-btn" onClick={() => setText(s)}>
                {s}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-primary" onClick={sendProblem} disabled={!text.trim()}>
            Send
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="quick-chips chat-choices">
          {AREAS.map((a) => (
            <button key={a} type="button" className="chip chip-btn" onClick={() => answer(a, { location: a })}>
              {a}
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="quick-chips chat-choices">
          {URGENCY.map((u) => (
            <button key={u} type="button" className="chip chip-btn" onClick={() => answer(u, { urgency: u })}>
              {u}
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="quick-chips chat-choices">
          {AVAILABILITY.map((a) => (
            <button key={a} type="button" className="chip chip-btn" onClick={() => answer(a, { availability: a })}>
              {a}
            </button>
          ))}
        </div>
      )}

      {step === 4 && (
        <div className="chat-summary">
          <p className="structured-label">Structured request</p>
          <div className="chips">
            <span className="chip">{draft.category}</span>
            <span className="chip">{draft.urgency}</span>
            <span className="chip">{draft.location}</span>
            <span className="chip">{draft.availability}</span>
          </div>
          <p className="chat-summary-text">{draft.description}</p>
          {error && <p className="form-error">{error}</p>}
          <button type="button" className="btn btn-primary" onClick={createRequest} disabled={busy}>
            {busy ? "Creating request…" : "Create request & find professionals"}
          </button>
        </div>
      )}
    </div>
  );
}
