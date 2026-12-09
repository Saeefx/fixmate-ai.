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

const jobs = [
  { title: "Kitchen tap", price: "₦19,500", meta: "2 quotes" },
  { title: "AC service", price: "₦32,500", meta: "Completed" },
  { title: "Socket repair", price: "₦19,500", meta: "Booked" },
  { title: "Sink unblock", price: "₦15,000", meta: "Completed" },
  { title: "Wardrobe hinge", price: "₦12,000", meta: "Quotes in" },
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

function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a4.5 4.5 0 0 0 5.9 5.9L13 19.9a2.5 2.5 0 0 1-3.5-3.5z" />
        <path d="M4 4l4.2 4.2M9.6 9.6l-2.3 2.3" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="FixMate AI home">
            <Mark />
            <span>
              FixMate <b>AI</b>
            </span>
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#pros">For pros</a>
          </nav>
          <a className="btn btn-dark btn-sm header-cta" href="/login">
            Get started
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" /> Free · No sign-up · Lagos &amp; Abuja
            </p>
            <h1 className="hero-title">
              <span className="line-1">Describe the repair.</span>
              <span className="line-2">
                Book the <em>right pro</em>.
              </span>
            </h1>
            <p className="lede">
              Say what&apos;s broken in plain words. FixMate AI turns it into a structured request, matches
              verified professionals nearby and keeps every quote, booking and receipt in one place.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/login">
                Describe your repair
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-ghost" href="#how">
                See how it works
              </a>
            </div>
            <p className="hero-caption">Comparing quotes? Open a request and see real prices.</p>
          </div>

          <div className="hero-visual" aria-label="Example repair request with quotes">
            <span className="hero-glow" aria-hidden="true" />
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-head">
                  <span className="phone-brand">
                    <span className="mini-mark" aria-hidden="true">FM</span> FixMate
                  </span>
                  <span className="phone-chip">Quotes in</span>
                </div>
                <p className="phone-title">Kitchen tap dripping</p>
                <p className="phone-sub">Lekki · Plumbing · Tomorrow</p>

                <div className="quote-row best">
                  <span>
                    <b>Tunde Bakare</b>
                    <i>4.8★ · Lekki</i>
                  </span>
                  <b>₦15,000</b>
                </div>
                <div className="quote-row">
                  <span>
                    <b>Emeka Nwosu</b>
                    <i>4.5★ · Gbagada</i>
                  </span>
                  <b>₦18,500</b>
                </div>
                <div className="quote-row">
                  <span>
                    <b>Yusuf Bello</b>
                    <i>4.6★ · Surulere</i>
                  </span>
                  <b>₦23,000</b>
                </div>

                <span className="phone-btn">Accept quote →</span>
                <p className="phone-note">3 verified pros · prices they submitted</p>
              </div>
            </div>

            <div className="float-card float-a">
              <span className="float-icon" aria-hidden="true">✓</span>
              <span>
                <strong>Request sent</strong>
                <span>Leaking kitchen tap · Lekki</span>
              </span>
            </div>
            <div className="float-card float-b">
              <span className="float-icon" aria-hidden="true">◎</span>
              <span>
                <strong>3 pros matched</strong>
                <span>Verified near you</span>
              </span>
            </div>
            <div className="float-card float-c">
              <span className="float-icon" aria-hidden="true">✓</span>
              <span>
                <strong>Booked</strong>
                <span>Tunde Bakare · Thu 10 Dec</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Recent jobs">
        <h2>
          <span>Any repair. Any naira budget.</span>
          <b>Handled by the right pro.</b>
        </h2>
        <div className="ticker-track">
          {jobs.map((j) => (
            <div className="ticker-card" key={j.title}>
              <span className="ticker-title">{j.title}</span>
              <span className="ticker-price">{j.price}</span>
              <span className="ticker-chip">{j.meta}</span>
            </div>
          ))}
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
            <a className="btn btn-light" href="/login">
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
          <a className="btn btn-dark" href="/login">
            Start a repair request
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="brand brand-footer">
            <Mark />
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
