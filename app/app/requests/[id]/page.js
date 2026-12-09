import { notFound } from "next/navigation";
import { readDb, quoteTotal } from "@/lib/db";
import { matchProviders } from "@/lib/match";
import StatusPill from "@/components/StatusPill";
import AcceptQuoteButton from "@/components/AcceptQuoteButton";
import { naira, dateLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

const STEPS = ["Requested", "Quotes", "Booked", "Completed"];
const STEP_INDEX = { quotes: 1, booked: 2, in_progress: 2, completed: 3 };

export default function RequestDetailPage({ params }) {
  const db = readDb();
  const request = db.requests.find((r) => r.id === params.id);
  if (!request) notFound();

  const quotes = db.quotes
    .filter((q) => q.requestId === request.id)
    .sort((a, b) => quoteTotal(a) - quoteTotal(b));
  const booking = db.bookings.find((b) => b.requestId === request.id);
  const matches = matchProviders(request, db.providers);
  const idx = STEP_INDEX[request.status] ?? 0;
  const bestId = quotes.length > 0 ? quotes[0].id : null;

  return (
    <>
      <a href="/app" className="back-link">
        ← Back to dashboard
      </a>

      <div className="app-head">
        <div>
          <h1>{request.title}</h1>
          <p>
            {request.category} · {request.location} · {request.urgency}
          </p>
        </div>
        <StatusPill status={request.status} />
      </div>

      <div className="progress-track" aria-label="Repair progress">
        {STEPS.map((label, i) => {
          const cls = request.status === "completed" ? "done" : i < idx ? "done" : i === idx ? "current" : "";
          return (
            <span key={label} className={`progress-step ${cls}`}>
              {label}
            </span>
          );
        })}
      </div>

      <div className="detail-grid">
        <div>
          <section className="panel detail-summary">
            <div className="panel-head">
              <h2>Structured request</h2>
            </div>
            <p>{request.description}</p>
            <div className="detail-chips">
              <span className="chip">{request.category}</span>
              <span className="chip">{request.urgency}</span>
              <span className="chip">{request.location}</span>
              <span className="chip">{request.availability}</span>
            </div>
            {request.transcript?.length > 0 && (
              <details className="transcript">
                <summary>View intake conversation</summary>
                <div className="transcript-thread">
                  {request.transcript.map((m, i) => (
                    <p key={i} className={`bubble ${m.role === "user" ? "user" : "ai"}`}>
                      {m.text}
                    </p>
                  ))}
                </div>
              </details>
            )}
          </section>

          {booking && (
            <section className="panel">
              <div className="panel-head">
                <h2>Booking</h2>
              </div>
              <article className="booking-card">
                <div className="booking-row">
                  <div className="booking-when">
                    <strong>{booking.providerName}</strong>
                    <span>{dateLabel(booking.scheduledFor)}</span>
                  </div>
                  <span className="booking-total">{naira(booking.total)}</span>
                  <StatusPill status={request.status} />
                </div>
                <p className="detail-note">
                  {request.status === "completed"
                    ? "This repair is complete. Notes and cost are saved in your history."
                    : "Your professional updates the job status — you'll see it here as the visit progresses."}
                </p>
              </article>
            </section>
          )}

          <section className="panel">
            <div className="panel-head">
              <h2>Quotations</h2>
            </div>
            <p className="panel-sub">Prices are exactly what each professional submitted — nothing is invented.</p>
            {quotes.length === 0 ? (
              <div className="empty">No quotes yet. Matched professionals have been notified.</div>
            ) : (
              <div className="quote-list">
                {quotes.map((q) => {
                  const total = quoteTotal(q);
                  const cls = ["quote-card", q.id === bestId ? "best" : "", q.status === "accepted" ? "accepted" : "", q.status === "declined" ? "declined" : ""]
                    .filter(Boolean)
                    .join(" ");
                  return (
                    <article className={cls} key={q.id}>
                      <div className="quote-head">
                        <div>
                          <strong>{q.providerName}</strong>
                          <br />
                          <span>{q.trade}</span>
                        </div>
                        {q.id === bestId && <span className="best-badge">Best value</span>}
                        <span className="quote-total">{naira(total)}</span>
                      </div>
                      <div className="quote-lines">
                        <span>Labour {naira(q.labour)}</span>
                        <span>Materials {naira(q.materials)}</span>
                        <span>Inspection {naira(q.inspection)}</span>
                      </div>
                      {q.note && <p className="quote-note">{q.note}</p>}
                      <div className="quote-actions">
                        {q.status === "accepted" && <span className="quote-status">✓ Accepted — booking confirmed</span>}
                        {q.status === "declined" && <span className="quote-status" style={{ color: "#8b97a9" }}>Not selected</span>}
                        {q.status === "pending" && request.status === "quotes" && <AcceptQuoteButton quoteId={q.id} />}
                        {q.status === "pending" && request.status !== "quotes" && <span className="quote-status" style={{ color: "#8b97a9" }}>Closed</span>}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <div>
          <section className="panel">
            <div className="panel-head">
              <h2>Matched professionals</h2>
            </div>
            <p className="panel-sub">Ranked by trade, location, rating and verification.</p>
            <div className="match-list">
              {matches.length === 0 && <div className="empty">No professionals match this trade yet.</div>}
              {matches.map((m) => (
                <article className="match-card" key={m.provider.id}>
                  <span className="match-avatar" aria-hidden="true">
                    {m.provider.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                  </span>
                  <div className="match-body">
                    <div className="match-name">
                      <strong>{m.provider.name}</strong>
                      <span className="match-score">{m.score}% match</span>
                    </div>
                    <ul className="match-reasons">
                      {m.reasons.map((reason) => (
                        <li key={reason}>{reason}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
