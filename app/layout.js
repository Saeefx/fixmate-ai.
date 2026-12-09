import "./globals.css";
import "./dashboard.css";

export const metadata = {
  title: "FixMate AI — Your problem. The right professional.",
  description:
    "FixMate AI turns a repair problem into a booked, trusted professional — AI intake, smart matching, transparent quotations and booking in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
