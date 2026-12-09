import { cookies } from "next/headers";
import { readDb } from "@/lib/db";
import { demoProviderId } from "@/lib/match";
import QuoteForm from "@/components/QuoteForm";
import BookingActions from "@/components/BookingActions";
import StatusPill from "@/components/StatusPill";
import { naira, dateLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function ProDashboardPage() {
  const name = cookies().get("fixmate_name")?.value || "Tunde Bakare";
  const db = readDb();
  const pro = db.providers.find((p) => p.id === demoProviderId());
  const openRequests = db.requests
    .filter((r) => r.status === "quotes")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const myQuotes = db.quotes.filter((q) => q.providerId === pro.id);
  const quotedIds = new Set(myQuotes.map((q) => q.requestId));
  const matched = openRequests.filter((r) => r.category === pro.trade && !quotedIds.has(r.id));
  const others = openRequests.filter((r) => r.category !== pro.trade && !quotedIds.has(r.id));
  const myBookings = db.bookings.filter((b) => b.providerId === pro.id);
  const activeBookings = myBookings.filter((b) => b.status !== "completed");
  const completedJobs = db.requests.filter((r) => r.providerName === pro.name && r.status === "completed");
  const earnings = completedJobs.reduce((sum, r) => sum + (r.finalCost || 0), 0);
  const requestFor = (id) => db.requests.find((r) => r.id === id);

  return (
    <>
      <div className="app-head">
        <div>
          <h1>Hello, {name.split(" ")[0]}</h1>
          <p>Matched job requests, quotations and bookings in one place.</p>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <b>{matched.length}</b>
          <span>Matched requests</span>
        </div>
        <div className="stat">
          <b>{myQuotes.length}</b>
          <span>Quotes sent</span>
        </div>
        <div className="stat">
          <b>{activeBookings.length}</b>
          <span>Active bookings</span>
        </div>
        <div className="stat">
          <b>{naira(earnings)}</b>
          <span>Earned so far</span>
        </div>
      </div>

      <div className="pro-grid">
        <div>
          <section className="panel">
            <div className="pro-profile">
              <div className="pro-profile-top">
                <span className="match-avatar" aria-hidden="true">
                  {pro.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                </span>
                <div>
                  <h2>{pro.name}</h2>
                  <span className="pro-line">
                    {pro.trade} · {pro.area}
                  </span>
                </div>
              </div>
              <div className="pro-skills">
                {pro.verified && <span className="pro-verified">Verified professional</span>}
                <span className="chip">{pro.rating.toFixed(1)}★ · {pro.jobs} jobs</span>
              </div>
              <p className="pro-bio">{pro.bio}</p>
              <div className="pro-skills">
                {pro.skills.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Your bookings</h2>
            </div>
            {activeBookings.length === 0 ? (
              <div className="empty">No active bookings right now.</div>
            ) : (
              activeBookings.map((b) => {
                const r = requestFor(b.requestId);
                return (
                  <article className="booking-card" key={b.id}>
                    <div className="booking-row">
                      <div className="booking-when">
                        <strong>{r ? r.title : "Repair visit"}</strong>
                        <span>{dateLabel(b.scheduledFor)}</span>
                      </div>
                      <span className="booking-total">{naira(b.total)}</span>
                    </div>
                    <div className="booking-row">
                      <StatusPill status={r ? r.status : "booked"} />
                      <BookingActions bookingId={b.id} status={b.status} />
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </div>

        <div>
          <section className="panel">
            <div className="panel-head">
              <h2>Matched to your trade</h2>
            </div>
            <p className="panel-sub">Customers in {pro.area} and nearby who described a {pro.trade.toLowerCase()} job.</p>
            {matched.length === 0 ? (
              <div className="empty">No new matched requests. Check back soon.</div>
            ) : (
              <div className="req-list">
                {matched.map((r) => (
                  <article className="req-card" key={r.id}>
                    <div className="req-card-top">
                      <p className="req-title">{r.title}</p>
                      <span className="pill pill-quotes">New</span>
                    </div>
                    <p className="quote-note">{r.description}</p>
                    <div className="req-meta">
                      <span>{r.location}</span>
                      <span>{r.urgency}</span>
                      <span>Available {r.availability.toLowerCase()}</span>
                    </div>
                    <QuoteForm requestId={r.id} />
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Other open requests</h2>
            </div>
            <p className="panel-sub">Outside your usual trade, but still open for quotations.</p>
            {others.length === 0 ? (
              <div className="empty">Nothing else open right now.</div>
            ) : (
              <div className="req-list">
                {others.map((r) => (
                  <article className="req-card" key={r.id}>
                    <div className="req-card-top">
                      <p className="req-title">{r.title}</p>
                      <span className="chip">{r.category}</span>
                    </div>
                    <div className="req-meta">
                      <span>{r.location}</span>
                      <span>{r.urgency}</span>
                    </div>
                    <QuoteForm requestId={r.id} />
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Completed jobs</h2>
            </div>
            {completedJobs.length === 0 ? (
              <div className="empty">Completed jobs will appear here.</div>
            ) : (
              <div className="req-list">
                {completedJobs.map((r) => (
                  <article className="req-card" key={r.id}>
                    <div className="req-card-top">
                      <p className="req-title">{r.title}</p>
                      <span className="pill pill-completed">Completed</span>
                    </div>
                    <div className="req-meta">
                      <span>{r.location}</span>
                      <span>{r.finalCost ? naira(r.finalCost) : "—"}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
