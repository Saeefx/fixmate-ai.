"use client";

import { useState } from "react";

export default function LogoutButton() {
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    await fetch("/api/demo-logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <button type="button" className="logout-btn" onClick={logout} disabled={busy}>
      {busy ? "…" : "Switch"}
    </button>
  );
}
