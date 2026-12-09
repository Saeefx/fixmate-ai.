"use client";

import { useState } from "react";

export default function QuoteForm({ requestId }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ labour: "", materials: "", inspection: "", note: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/requests/${requestId}/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ providerId: "p_tunde", ...form }),
      });
      if (!res.ok) throw new Error("Could not send the quotation");
      setOpen(false);
      setForm({ labour: "", materials: "", inspection: "", note: "" });
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(true)}>
        Send a quotation
      </button>
    );
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="quote-form-row">
        <label className="field">
          <span>Labour (₦)</span>
          <input className="input" type="number" min="0" required value={form.labour} onChange={update("labour")} />
        </label>
        <label className="field">
          <span>Materials (₦)</span>
          <input className="input" type="number" min="0" value={form.materials} onChange={update("materials")} />
        </label>
        <label className="field">
          <span>Inspection (₦)</span>
          <input className="input" type="number" min="0" value={form.inspection} onChange={update("inspection")} />
        </label>
      </div>
      <label className="field">
        <span>Note to customer</span>
        <input className="input" value={form.note} onChange={update("note")} placeholder="What the price covers…" />
      </label>
      {error && <p className="form-error">{error}</p>}
      <div className="quote-form-actions">
        <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
          {busy ? "Sending…" : "Send quotation"}
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
}
