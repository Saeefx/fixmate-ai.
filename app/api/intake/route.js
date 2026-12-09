import { NextResponse } from "next/server";
import { llmConfigured, runIntakeModel } from "@/lib/llm";
import { fallbackIntake } from "@/lib/intake";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const draft = body.draft && typeof body.draft === "object" ? body.draft : {};

  if (llmConfigured()) {
    try {
      return NextResponse.json(await runIntakeModel(messages, draft));
    } catch (error) {
      console.error("intake model error:", error.message);
    }
  }

  return NextResponse.json(fallbackIntake(messages, draft));
}
