import { NextResponse } from "next/server";
import { readDb, writeDb, uid } from "@/lib/db";
import { estimateQuote } from "@/lib/agent";
import { matchProviders, demoProviderId } from "@/lib/match";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const body = await req.json();
  if (!body.description || !body.category) {
    return NextResponse.json({ error: "description and category are required" }, { status: 400 });
  }

  const db = readDb();
  const request = {
    id: uid("r"),
    customer: body.customer || "Ada Okafor",
    title: body.title || String(body.description).slice(0, 70),
    description: body.description,
    category: body.category,
    urgency: body.urgency || "This week",
    location: body.location || "Lekki",
    availability: body.availability || "Tomorrow morning",
    status: "quotes",
    createdAt: new Date().toISOString(),
    transcript: body.transcript || [],
  };
  db.requests.push(request);

  const matches = matchProviders(request, db.providers).filter(
    (m) => m.provider.id !== demoProviderId()
  );
  for (const m of matches.slice(0, 2)) {
    const q = estimateQuote(m.provider, request);
    db.quotes.push({
      id: uid("q"),
      requestId: request.id,
      providerId: m.provider.id,
      providerName: m.provider.name,
      trade: m.provider.trade,
      labour: q.labour,
      materials: q.materials,
      inspection: q.inspection,
      note: q.note,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  }

  writeDb(db);
  return NextResponse.json({ id: request.id });
}
