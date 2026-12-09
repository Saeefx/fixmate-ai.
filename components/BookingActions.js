"use client";

import { useState } from "react";

export default function BookingActions({ bookingId, status }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function setStatus(next) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error("Could not update the booking");
      window.location.reload();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (status === "completed") return null;

  return (
    <div className="booking-actions">
      {status === "scheduled" && (
        <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => setStatus("in_progress")}>
          Start job
        </button>
      )}
      {status === "in_progress" && (
        <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => setStatus("completed")}>
          Mark complete
        </button>
      )}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
