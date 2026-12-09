import { cookies } from "next/headers";
import LogoutButton from "@/components/LogoutButton";
import "../dashboard.css";

export default function CustomerLayout({ children }) {
  const name = cookies().get("fixmate_name")?.value || "Ada Okafor";
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <>
      <header className="app-top">
        <div className="app-wrap app-top-inner">
          <a href="/" className="brand brand-app" aria-label="FixMate AI home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a4.5 4.5 0 0 0 5.9 5.9L13 19.9a2.5 2.5 0 0 1-3.5-3.5z" />
                <path d="M4 4l4.2 4.2M9.6 9.6l-2.3 2.3" />
              </svg>
            </span>
            <span>
              FixMate <b>AI</b>
            </span>
          </a>
          <nav className="app-tabs" aria-label="Customer">
            <a href="/app">Dashboard</a>
            <a href="/app/new">New request</a>
            <a href="/app/history">Repair history</a>
          </nav>
          <div className="app-user">
            <span className="app-user-avatar">{initials}</span>
            <div>
              <strong>{name}</strong>
              <span>Customer</span>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="app-main">
        <div className="app-wrap">{children}</div>
      </main>
    </>
  );
}
