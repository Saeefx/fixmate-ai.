import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PATCH(req, { params }) {
  const { status } = await req.json();
  if (!["scheduled", "in_progress", "completed"].includes(status)) {
    return NextResponse.json({ error: "invalid status" }, { status: 400 });
  }

  const db = readDb();
  const booking = db.bookings.find((b) => b.id === params.id);
  if (!booking) return NextResponse.json({ error: "booking not found" }, { status: 404 });

  booking.status = status;
  const request = db.requests.find((r) => r.id === booking.requestId);
  if (request) {
    if (status === "in_progress") request.status = "in_progress";
    if (status === "completed") {
      request.status = "completed";
      request.completedAt = new Date().toISOString();
      request.finalCost = booking.total;
      request.providerName = booking.providerName;
    }
  }
  writeDb(db);
  return NextResponse.json({ ok: true });
}
