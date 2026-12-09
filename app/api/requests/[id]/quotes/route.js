import { NextResponse } from "next/server";
import { readDb, writeDb, uid } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req, { params }) {
  const db = readDb();
  const request = db.requests.find((r) => r.id === params.id);
  if (!request) return NextResponse.json({ error: "request not found" }, { status: 404 });

  const body = await req.json();
  const provider = db.providers.find((p) => p.id === body.providerId);
  if (!provider) return NextResponse.json({ error: "provider not found" }, { status: 400 });

  const quote = {
    id: uid("q"),
    requestId: request.id,
    providerId: provider.id,
    providerName: provider.name,
    trade: provider.trade,
    labour: Number(body.labour || 0),
    materials: Number(body.materials || 0),
    inspection: Number(body.inspection || 0),
    note: String(body.note || "").trim(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  db.quotes.push(quote);
  writeDb(db);
  return NextResponse.json({ id: quote.id });
}
