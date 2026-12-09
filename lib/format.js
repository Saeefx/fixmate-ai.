export const naira = (n) => "₦" + Number(n || 0).toLocaleString("en-NG");

export const dateLabel = (iso) =>
  new Date(iso).toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
