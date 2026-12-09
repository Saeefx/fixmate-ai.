import { cookies } from "next/headers";
import { readDb } from "@/lib/db";
import { naira } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function HistoryPage() {
  const name = cookies().get("fixmate_name")?.value || "Ada Okafor";
  const db = readDb();
  const completed = db.requests
    .filter((r) => r.customer === name && r.status === "completed")
    .sort((a, b) => new Date(b.completedAt || b.createdAt) - new Date(a.completedAt || a.createdAt));

  return (
    <>
      <div className="app-head">
        <div>
          <h1>Repair history</h1>
          <p>Every finished job with its provider, cost and service notes.</p>
        </div>
        <a className="btn btn-primary btn-sm" href="/app/new">
          New repair request
        </a>
      </div>

      {completed.length === 0 ? (
        <div className="panel">
          <div className="empty">No completed repairs yet.</div>
        </div>
      ) : (
        <div className="req-list">
          {completed.map((r) => (
            <article className="req-card" key={r.id}>
              <div className="req-card-top">
                <p className="req-title">{r.title}</p>
                <span className="pill pill-completed">Completed</span>
              </div>
              <div className="req-meta">
                <span>{r.category}</span>
                <span>{r.location}</span>
                <span>
                  {r.completedAt
                    ? new Date(r.completedAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })
                    : "—"}
                </span>
                {r.providerName && <span>{r.providerName}</span>}
              </div>
              <div className="req-foot">
                <span className="stars">{"★".repeat(r.rating || 5)}</span>
                <span>{r.finalCost ? naira(r.finalCost) : "Cost not recorded"}</span>
                <a href={`/app/requests/${r.id}`}>Receipt →</a>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
