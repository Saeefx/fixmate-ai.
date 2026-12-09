const LABELS = {
  quotes: "Quotes in",
  booked: "Booked",
  in_progress: "In progress",
  completed: "Completed",
};

export default function StatusPill({ status }) {
  return <span className={`pill pill-${status}`}>{LABELS[status] || status}</span>;
}
