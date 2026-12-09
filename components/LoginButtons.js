"use client";

import { useState } from "react";

export default function LoginButtons() {
  const [busy, setBusy] = useState("");

  async function login(role, name) {
    setBusy(role);
    await fetch("/api/demo-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, name }),
    });
    window.location.href = role === "pro" ? "/pro" : "/app";
  }

  return (
    <div className="login-options">
      <div className="login-card">
        <span className="login-avatar">AO</span>
        <h3>Ada Okafor</h3>
        <p>Customer · 4 repair requests, 1 active booking</p>
        <button type="button" className="btn btn-primary" disabled={busy === "customer"} onClick={() => login("customer", "Ada Okafor")}>
          {busy === "customer" ? "Signing in…" : "Continue as customer"}
        </button>
      </div>
      <div className="login-card">
        <span className="login-avatar login-avatar-pro">TB</span>
        <h3>Tunde Bakare</h3>
        <p>Professional · Plumbing, Lekki · 4.8★</p>
        <button type="button" className="btn btn-ghost" disabled={busy === "pro"} onClick={() => login("pro", "Tunde Bakare")}>
          {busy === "pro" ? "Signing in…" : "Continue as professional"}
        </button>
      </div>
    </div>
  );
}
