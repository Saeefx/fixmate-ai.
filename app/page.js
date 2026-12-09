const features = [
  {
    title: "AI Repair Assistant",
    body: "Describe the problem in plain language. The assistant asks the right follow-up questions and turns it into a structured request.",
    icon: "chat",
  },
  {
    title: "Smart Professional Matching",
    body: "Providers are matched on trade, location and availability — and every recommendation explains why it was made.",
    icon: "match",
  },
  {
    title: "Transparent Quotations",
    body: "Compare labour, materials and inspection costs side by side, using prices real providers actually submitted.",
    icon: "quote",
  },
  {
    title: "Booking Management",
    body: "Arrange the visit, get confirmations and reminders, and follow the repair from accepted to complete.",
    icon: "calendar",
  },
  {
    title: "Professional Dashboard",
    body: "Artisans manage their profile, receive job requests, send quotations and keep bookings in one workspace.",
    icon: "dashboard",
  },
  {
    title: "Repair History",
    body: "Every job keeps its service notes and receipts, so maintenance stays tracked instead of forgotten.",
    icon: "history",
  },
];

const steps = [
  { n: "01", title: "Describe the problem", body: "Type it or talk it through — a leaking tap, a tripping breaker, an AC that won't cool." },
  { n: "02", title: "Get a structured request", body: "The assistant organises category, urgency, location and access details into a clear job brief." },
  { n: "03", title: "Compare matched quotes", body: "Review relevant professionals and their real quotations, with the reasons behind each match." },
  { n: "04", title: "Book and track", body: "Confirm the appointment, get reminders, and follow the repair through to a documented finish." },
];

const users = [
  "Homeowners",
  "Tenants",
  "Landlords",
  "Property managers",
  "Small businesses",
  "Plumbers",
  "Electricians",
  "AC technicians",
  "Appliance repair",
  "Skilled artisans",
];

function Icon({ name }) {
  const paths = {
    chat: "M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4v-4A2.5 2.5 0 0 1 4 13.5z",
    match: "M8 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm14 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM2 20v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1M14 20v-1a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v1",
    quote: "M4 4h16v16H4zM8 9h8M8 13h5",
    calendar: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4M9 15l2 2 4-4",
    dashboard: "M3 3h7v8H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 15h7v6H3z",
    history: "M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v5l4 2",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="FixMate AI home">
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
          <nav className="nav" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#pros">For pros</a>
          </nav>
          <a className="btn btn-primary btn-sm header-cta" href="#request">
            Start a request
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" /> AI-powered repair coordination
            </p>
            <h1>
              From repair problem
              <br />
              to the <em>right professional</em>.
            </h1>
            <p className="lede">
              Finding a trustworthy artisan shouldn&apos;t feel like a gamble. FixMate AI turns a few plain
              words into a structured request, matches you with relevant professionals and keeps the whole
              repair transparent — from first quote to final receipt.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#request">
                Describe your repair
              </a>
              <a className="btn btn-ghost" href="#how">
                See how it works
              </a>
            </div>
            <ul className="hero-points">
              <li>Real provider quotations</li>
              <li>Human-approved decisions</li>
              <li>No invented professionals</li>
            </ul>
          </div>

          <div className="hero-card" id="request" aria-label="Example repair intake">
            <div className="mock-top">
              <span className="mock-avatar" aria-hidden="true">AI</span>
              <div>
                <strong>Repair Assistant</strong>
                <span>Listening for details…</span>
              </div>
              <span className="mock-live" aria-hidden="true" />
            </div>

            <div className="mock-thread">
              <p className="bubble user">
                My kitchen tap has been dripping for two days and the cabinet under the sink is getting damp.
              </p>
              <p className="bubble ai">
                Got it — a plumbing leak. Is the water still running, and can someone be home tomorrow
                afternoon?
              </p>
              <p className="bubble user">Yes, tomorrow after 2pm works.</p>
            </div>

            <div className="structured">
              <p className="structured-label">Structured request</p>
              <div className="chips">
                <span className="chip">Plumbing</span>
                <span className="chip">Leak · Medium urgency</span>
                <span className="chip">Tomorrow, 2–5pm</span>
              </div>
              <div className="matched">
                <span className="matched-dot" aria-hidden="true" />
                <p>
                  <strong>3 plumbers matched</strong>
                  <span>Rated, available nearby · real quotes only</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="strip" aria-label="What the platform handles">
        <div className="wrap strip-inner">
          <span>Intake</span>
          <span aria-hidden="true">·</span>
          <span>Matching</span>
          <span aria-hidden="true">·</span>
          <span>Quotations</span>
          <span aria-hidden="true">·</span>
          <span>Booking</span>
          <span aria-hidden="true">·</span>
          <span>Repair history</span>
        </div>
      </section>

      <section className="section" id="problem">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">The problem</p>
            <h2>Repairs are stressful before the work even starts.</h2>
            <ul className="checklist problem-list">
              <li>Finding someone trustworthy feels like guesswork.</li>
              <li>Quotations are vague and hard to compare.</li>
              <li>Appointments get lost in scattered messages.</li>
              <li>Incomplete jobs are hard to follow up on.</li>
            </ul>
          </div>
          <div className="solution-card">
            <p className="eyebrow eyebrow-light">Our solution</p>
            <h3>One intelligent path from problem to repair.</h3>
            <p>
              FixMate AI organises the details, surfaces relevant professionals and keeps prices and
              appointments in one transparent place — so customers stop chasing and artisans stop
              guessing.
            </p>
            <div className="solution-note">
              Important actions stay under human control. The AI does not certify professionals, invent
              quotations or authorise repairs.
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="features">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Core features</p>
            <h2>Built around the whole repair, not just the search.</h2>
            <p className="section-sub">
              Six connected pieces that take a repair request from a sentence to a documented, completed job.
            </p>
          </div>
          <div className="grid">
            {features.map((f) => (
              <article className="card" key={f.title}>
                <span className="card-icon" aria-hidden="true">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2>Four steps. No phone-tag.</h2>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-pros" id="pros">
        <div className="wrap two-col pros-inner">
          <div>
            <p className="eyebrow eyebrow-light">For professionals</p>
            <h2>Steady work from customers who already described the job.</h2>
            <p className="pros-copy">
              Artisans get structured requests instead of vague messages, a dashboard for quotes and
              bookings, and a track record that builds trust with the next customer.
            </p>
            <a className="btn btn-light" href="#request">
              Join as a professional
            </a>
          </div>
          <ul className="pros-list">
            <li>
              <strong>Clear briefs</strong>
              <span>Category, urgency and access details before you quote.</span>
            </li>
            <li>
              <strong>Your prices</strong>
              <span>Customers compare the quotations you actually submit.</span>
            </li>
            <li>
              <strong>Organised bookings</strong>
              <span>Confirmations and reminders in one calendar.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Who it&apos;s for</p>
            <h2>Built for everyone on both sides of a repair.</h2>
          </div>
          <ul className="user-chips">
            {users.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <h2>Your problem. The right professional. A smarter solution.</h2>
            <p>Start with a sentence — FixMate AI handles the rest of the coordination.</p>
          </div>
          <a className="btn btn-dark" href="#request">
            Start a repair request
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a4.5 4.5 0 0 0 5.9 5.9L13 19.9a2.5 2.5 0 0 1-3.5-3.5z" />
                <path d="M4 4l4.2 4.2M9.6 9.6l-2.3 2.3" />
              </svg>
            </span>
            <span>
              FixMate <b>AI</b>
            </span>
          </div>
          <p className="footer-note">
            Early-stage project — features described are the proposed product scope. © 2026 FixMate AI.
          </p>
        </div>
      </footer>
    </main>
  );
}
