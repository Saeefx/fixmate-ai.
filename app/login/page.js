import LoginButtons from "@/components/LoginButtons";

export const metadata = { title: "Sign in — FixMate AI" };

export default function LoginPage() {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <a href="/" className="brand" aria-label="FixMate AI home">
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
        <h1>Choose a demo view</h1>
        <p>This prototype ships with one customer and one professional. No password needed.</p>
        <LoginButtons />
        <p className="auth-note">
          Prototype demo views only. Real registration and sign-in come in a later build.
        </p>
      </div>
    </main>
  );
}
