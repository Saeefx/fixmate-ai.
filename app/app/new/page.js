import IntakeChat from "@/components/IntakeChat";

export const metadata = { title: "New repair request — FixMate AI" };

export default function NewRequestPage() {
  return (
    <>
      <a href="/app" className="back-link">
        ← Back to dashboard
      </a>
      <div className="app-head">
        <div>
          <h1>Describe the problem</h1>
          <p>The assistant asks a few follow-up questions, then builds a structured request.</p>
        </div>
      </div>
      <IntakeChat />
    </>
  );
}
