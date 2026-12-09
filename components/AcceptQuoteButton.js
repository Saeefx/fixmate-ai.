"use client";

import { useState } from "react";

export default function AcceptQuoteButton({ quoteId }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function accept() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/quotes/${quoteId}/accept`, { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not accept this quote");
      }
      window.location.reload();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" className="btn btn-primary btn-sm" onClick={accept} disabled={busy}>
        {busy ? "Booking…" : "Accept & book"}
      </button>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
