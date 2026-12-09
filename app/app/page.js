import { cookies } from "next/headers";
import { readDb } from "@/lib/db";
import StatusPill from "@/components/StatusPill";
import { naira, dateLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const name = cookies().get("fixmate_name")?.value || "Ada Okafor";
  const db = readDb();
  const requests = db.requests
    .filter((r) => r.customer === name)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const active = requests.filter((r) => r.status !== "completed");
  const completed = requests.filter((r) => r.status === "completed");
  const myBookings = db.bookings.filter((b) => requests.some((r) => r.id === b.requestId));
  const upcoming = myBookings.filter((b) => b.status !== "completed");
  const quotesFor = (id) => db.quotes.filter((q) => q.requestId === id);
  const requestFor = (id) => requests.find((r) => r.id === id);

  return (
    <>
      <div className="app-head">
        <div>
          <h1>Hello, {name.split(" ")[0]}</h1>
          <p>Describe a problem, compare real quotes and keep every repair tracked.</p>
        </div>
        <a className="btn btn-primary btn-sm" href="/app/new">
          New repair request
        </a>
      </div>

      <div className="stats">
        <div className="stat">
          <b>{active.length}</b>
          <span>Open requests</span>
        </div>
        <div className="stat">
          <b>{active.filter((r) => r.status === "quotes").reduce((s, r) => s + quotesFor(r.id).length, 0)}</b>
          <span>Quotes received</span>
        </div>
        <div className="stat">
          <b>{upcoming.length}</b>
          <span>Upcoming bookings</span>
        </div>
        <div className="stat">
          <b>{completed.length}</b>
          <span>Completed jobs</span>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Active repairs</h2>
          <a href="/app/history">View history</a>
        </div>
        {active.length === 0 ? (
          <div className="empty">
            No open repairs. <a href="/app/new">Describe a problem</a> to get matched with professionals.
          </div>
        ) : (
          <div className="req-list">
            {active.map((r) => {
              const quotes = quotesFor(r.id);
              const booking = db.bookings.find((b) => b.requestId === r.id);
              return (
                <article className="req-card" key={r.id}>
                  <div className="req-card-top">
                    <p className="req-title">{r.title}</p>
                    <StatusPill status={r.status} />
                  </div>
                  <div className="req-meta">
                    <span>{r.category}</span>
                    <span>{r.location}</span>
                    <span>{r.urgency}</span>
                    <span>Created {new Date(r.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</span>
                  </div>
                  <div className="req-foot">
                    <span>
                      {r.status === "quotes"
                        ? `${quotes.length} quote${quotes.length === 1 ? "" : "s"} · from ${naira(Math.min(...quotes.map((q) => q.labour + q.materials + q.inspection)))}`
                        : booking
                          ? `Booked with ${booking.providerName} · ${dateLabel(booking.scheduledFor)}`
                          : "Awaiting quotes"}
                    </span>
                    <a href={`/app/requests/${r.id}`}>Open →</a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Upcoming bookings</h2>
        </div>
        {upcoming.length === 0 ? (
          <div className="empty">No visits scheduled yet.</div>
        ) : (
          upcoming.map((b) => {
            const r = requestFor(b.requestId);
            return (
              <article className="booking-card" key={b.id}>
                <div className="booking-row">
                  <div className="booking-when">
                    <strong>{r ? r.title : "Repair visit"}</strong>
                    <span>
                      {b.providerName} · {dateLabel(b.scheduledFor)}
                    </span>
                  </div>
                  <span className="booking-total">{naira(b.total)}</span>
                  <StatusPill status={r ? r.status : "booked"} />
                </div>
                <div className="req-foot">
                  <span>Booking confirmed · reminders active</span>
                  <a href={`/app/requests/${b.requestId}`}>View job →</a>
                </div>
              </article>
            );
          })
        )}
      </section>
    </>
  );
}
