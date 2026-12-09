import { NextResponse } from "next/server";
import { readDb, writeDb, uid, quoteTotal, availabilityToDate } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req, { params }) {
  const db = readDb();
  const quote = db.quotes.find((q) => q.id === params.id);
  if (!quote) return NextResponse.json({ error: "quote not found" }, { status: 404 });

  const request = db.requests.find((r) => r.id === quote.requestId);
  if (!request) return NextResponse.json({ error: "request not found" }, { status: 404 });
  if (request.status !== "quotes") {
    return NextResponse.json({ error: "request is no longer open for quotes" }, { status: 409 });
  }

  for (const q of db.quotes.filter((q) => q.requestId === request.id)) {
    q.status = q.id === quote.id ? "accepted" : "declined";
  }
  request.status = "booked";

  const booking = {
    id: uid("b"),
    requestId: request.id,
    quoteId: quote.id,
    providerId: quote.providerId,
    providerName: quote.providerName,
    scheduledFor: availabilityToDate(request.availability),
    total: quoteTotal(quote),
    status: "scheduled",
  };
  db.bookings.push(booking);
  writeDb(db);
  return NextResponse.json({ bookingId: booking.id });
}
